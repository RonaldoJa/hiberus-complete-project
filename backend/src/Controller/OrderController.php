<?php

namespace App\Controller;

use App\Service\OrderService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/api/orders', name: 'api_orders_')]
class OrderController extends AbstractController
{
    public function __construct(
        private OrderService $orderService
    ) {
    }

    #[Route('', name: 'create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        try {
            $customerId = $request->headers->get('X-Customer-Id');
            if (!$customerId) {
                return $this->json(['error' => 'Customer ID required'], Response::HTTP_UNAUTHORIZED);
            }

            $data = json_decode($request->getContent(), true);

            if (!$data || !isset($data['items']) || !is_array($data['items'])) {
                return $this->json(['error' => 'Invalid request data'], Response::HTTP_BAD_REQUEST);
            }

            $order = $this->orderService->createOrder($customerId, $data['items']);

            return $this->json($this->formatOrder($order), Response::HTTP_CREATED);
        } catch (\Exception $e) {
            return $this->json(['error' => $e->getMessage()], Response::HTTP_BAD_REQUEST);
        }
    }

    #[Route('/{id}', name: 'get', methods: ['GET'])]
    public function get(int $id, Request $request): JsonResponse
    {
        try {
            $customerId = $request->headers->get('X-Customer-Id');
            if (!$customerId) {
                return $this->json(['error' => 'Customer ID required'], Response::HTTP_UNAUTHORIZED);
            }

            $order = $this->orderService->getOrder($id, $customerId);

            if (!$order) {
                return $this->json(['error' => 'Order not found'], Response::HTTP_NOT_FOUND);
            }

            return $this->json($this->formatOrder($order));
        } catch (\Exception $e) {
            return $this->json(['error' => $e->getMessage()], Response::HTTP_BAD_REQUEST);
        }
    }

    #[Route('/{id}/checkout', name: 'checkout', methods: ['POST'])]
    public function checkout(int $id, Request $request): JsonResponse
    {
        try {
            $customerId = $request->headers->get('X-Customer-Id');
            if (!$customerId) {
                return $this->json(['error' => 'Customer ID required'], Response::HTTP_UNAUTHORIZED);
            }

            $data = json_decode($request->getContent(), true);

            if (!$data || !isset($data['payment'])) {
                return $this->json(['error' => 'Payment data required'], Response::HTTP_BAD_REQUEST);
            }

            $order = $this->orderService->checkout($id, $customerId, $data['payment']);

            return $this->json([
                'message' => 'Payment processed successfully',
                'order' => $this->formatOrder($order)
            ]);
        } catch (\Exception $e) {
            return $this->json(['error' => $e->getMessage()], Response::HTTP_BAD_REQUEST);
        }
    }

    private function formatOrder($order): array
    {
        $items = [];
        foreach ($order->getItems() as $item) {
            $items[] = [
                'id' => $item->getId(),
                'product' => [
                    'id' => $item->getProduct()->getId(),
                    'name' => $item->getProduct()->getName(),
                ],
                'quantity' => $item->getQuantity(),
                'unitPrice' => $item->getUnitPrice(),
                'subtotal' => bcmul($item->getUnitPrice(), (string)$item->getQuantity(), 2)
            ];
        }

        return [
            'id' => $order->getId(),
            'customerId' => $order->getCustomerId(),
            'status' => $order->getStatus(),
            'total' => $order->getTotal(),
            'items' => $items,
            'createdAt' => $order->getCreatedAt()->format('Y-m-d H:i:s')
        ];
    }
}
