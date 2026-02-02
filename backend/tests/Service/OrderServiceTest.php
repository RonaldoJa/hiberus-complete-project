<?php

namespace App\Tests\Service;

use App\Entity\Order;
use App\Entity\Product;
use App\Repository\OrderRepository;
use App\Repository\ProductRepository;
use App\Service\OrderService;
use Doctrine\ORM\EntityManagerInterface;
use PHPUnit\Framework\TestCase;

class OrderServiceTest extends TestCase
{
    private OrderRepository $orderRepository;
    private ProductRepository $productRepository;
    private EntityManagerInterface $entityManager;
    private OrderService $orderService;

    protected function setUp(): void
    {
        $this->orderRepository = $this->createMock(OrderRepository::class);
        $this->productRepository = $this->createMock(ProductRepository::class);
        $this->entityManager = $this->createMock(EntityManagerInterface::class);
        
        $this->orderService = new OrderService(
            $this->orderRepository,
            $this->productRepository,
            $this->entityManager
        );
    }

    public function testCreateOrder(): void
    {
        $product = new Product();
        $product->setName('Test Product');
        $product->setPrice('99.99');
        $product->setStock(10);

        $this->productRepository
            ->expects($this->once())
            ->method('find')
            ->with(1)
            ->willReturn($product);

        $this->orderRepository
            ->expects($this->once())
            ->method('save')
            ->with($this->isInstanceOf(Order::class), true);

        $items = [
            ['productId' => 1, 'quantity' => 2]
        ];

        $order = $this->orderService->createOrder('customer-123', $items);

        $this->assertInstanceOf(Order::class, $order);
        $this->assertEquals('customer-123', $order->getCustomerId());
        $this->assertEquals('199.98', $order->getTotal());
        $this->assertCount(1, $order->getItems());
        $this->assertEquals(8, $product->getStock()); // Stock reduced
    }

    public function testCreateOrderInsufficientStock(): void
    {
        $product = new Product();
        $product->setName('Test Product');
        $product->setPrice('99.99');
        $product->setStock(1);

        $this->productRepository
            ->expects($this->once())
            ->method('find')
            ->with(1)
            ->willReturn($product);

        $items = [
            ['productId' => 1, 'quantity' => 5]
        ];

        $this->expectException(\RuntimeException::class);
        $this->expectExceptionMessage('Insufficient stock');

        $this->orderService->createOrder('customer-123', $items);
    }

    public function testCreateOrderProductNotFound(): void
    {
        $this->productRepository
            ->expects($this->once())
            ->method('find')
            ->with(999)
            ->willReturn(null);

        $items = [
            ['productId' => 999, 'quantity' => 1]
        ];

        $this->expectException(\RuntimeException::class);
        $this->expectExceptionMessage('Product 999 not found');

        $this->orderService->createOrder('customer-123', $items);
    }

    public function testGetOrder(): void
    {
        $order = new Order();
        $order->setCustomerId('customer-123');

        $this->orderRepository
            ->expects($this->once())
            ->method('find')
            ->with(1)
            ->willReturn($order);

        $result = $this->orderService->getOrder(1, 'customer-123');

        $this->assertInstanceOf(Order::class, $result);
        $this->assertEquals('customer-123', $result->getCustomerId());
    }

    public function testGetOrderWrongCustomer(): void
    {
        $order = new Order();
        $order->setCustomerId('customer-123');

        $this->orderRepository
            ->expects($this->once())
            ->method('find')
            ->with(1)
            ->willReturn($order);

        $result = $this->orderService->getOrder(1, 'customer-456');

        $this->assertNull($result);
    }

    public function testCheckoutSuccess(): void
    {
        $order = new Order();
        $order->setCustomerId('customer-123');
        $order->setTotal('99.99');

        $reflection = new \ReflectionClass($order);
        $property = $reflection->getProperty('id');
        $property->setAccessible(true);
        $property->setValue($order, 1);

        $this->orderRepository
            ->expects($this->once())
            ->method('find')
            ->with(1)
            ->willReturn($order);

        $this->entityManager
            ->expects($this->once())
            ->method('flush');

        $paymentData = [
            'cardNumber' => '4111111111111111',
            'cardHolder' => 'John Doe',
            'expiryDate' => '12/25',
            'cvv' => '123'
        ];

        $result = $this->orderService->checkout(1, 'customer-123', $paymentData);

        $this->assertEquals('paid', $result->getStatus());
    }

    public function testCheckoutInvalidPaymentData(): void
    {
        $order = new Order();
        $order->setCustomerId('customer-123');

        $reflection = new \ReflectionClass($order);
        $property = $reflection->getProperty('id');
        $property->setAccessible(true);
        $property->setValue($order, 1);

        $this->orderRepository
            ->expects($this->once())
            ->method('find')
            ->with(1)
            ->willReturn($order);

        $paymentData = []; // Invalid payment data

        $this->expectException(\RuntimeException::class);
        $this->expectExceptionMessage('Invalid payment data');

        $this->orderService->checkout(1, 'customer-123', $paymentData);
    }

    public function testCheckoutOrderNotFound(): void
    {
        $this->orderRepository
            ->expects($this->once())
            ->method('find')
            ->with(999)
            ->willReturn(null);

        $paymentData = [
            'cardNumber' => '4111111111111111',
            'cardHolder' => 'John Doe'
        ];

        $this->expectException(\RuntimeException::class);
        $this->expectExceptionMessage('Order not found');

        $this->orderService->checkout(999, 'customer-123', $paymentData);
    }
}
