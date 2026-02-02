<?php

namespace App\Service;

use App\Entity\Order;
use App\Entity\OrderItem;
use App\Repository\OrderRepository;
use App\Repository\ProductRepository;
use Doctrine\ORM\EntityManagerInterface;

class OrderService
{
    public function __construct(
        private OrderRepository $orderRepository,
        private ProductRepository $productRepository,
        private EntityManagerInterface $entityManager
    ) {
    }

    public function createOrder(string $customerId, array $items): Order
    {
        $order = new Order();
        $order->setCustomerId($customerId);

        foreach ($items as $itemData) {
            $product = $this->productRepository->find($itemData['productId']);
            
            if (!$product) {
                throw new \RuntimeException("Product {$itemData['productId']} not found");
            }

            if ($product->getStock() < $itemData['quantity']) {
                throw new \RuntimeException("Insufficient stock for product {$product->getName()}");
            }

            $orderItem = new OrderItem();
            $orderItem->setProduct($product);
            $orderItem->setQuantity($itemData['quantity']);
            $orderItem->setUnitPrice($product->getPrice());
            
            $order->addItem($orderItem);
            
            $product->decreaseStock($itemData['quantity']);
        }

        $order->calculateTotal();
        
        $this->orderRepository->save($order, true);

        return $order;
    }

    public function getOrder(int $orderId, string $customerId): ?Order
    {
        $order = $this->orderRepository->find($orderId);

        if (!$order || $order->getCustomerId() !== $customerId) {
            return null;
        }

        return $order;
    }

    public function checkout(int $orderId, string $customerId, array $paymentData): Order
    {
        $order = $this->getOrder($orderId, $customerId);

        if (!$order) {
            throw new \RuntimeException('Order not found');
        }

        if (!$order->isPending()) {
            throw new \RuntimeException('Order is not in pending status');
        }

        $this->processPayment($paymentData, $order->getTotal());

        $order->markAsPaid();
        $this->entityManager->flush();

        return $order;
    }

    private function processPayment(array $paymentData, string $amount): void
    {
        if (!isset($paymentData['cardNumber']) || !isset($paymentData['cardHolder'])) {
            throw new \RuntimeException('Invalid payment data');
        }

        if (rand(1, 10) === 1) {
            throw new \RuntimeException('Payment processing failed');
        }

    }
}
