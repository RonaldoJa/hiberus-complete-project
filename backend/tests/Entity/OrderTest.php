<?php

namespace App\Tests\Entity;

use App\Entity\Order;
use App\Entity\OrderItem;
use App\Entity\Product;
use PHPUnit\Framework\TestCase;

class OrderTest extends TestCase
{
    public function testOrderCreation(): void
    {
        $order = new Order();
        $order->setCustomerId('customer-123');

        $this->assertEquals('customer-123', $order->getCustomerId());
        $this->assertEquals(Order::STATUS_PENDING, $order->getStatus());
        $this->assertEquals('0.00', $order->getTotal());
        $this->assertInstanceOf(\DateTimeInterface::class, $order->getCreatedAt());
    }

    public function testAddItem(): void
    {
        $order = new Order();
        $product = new Product();
        $product->setName('Test Product');
        $product->setPrice('99.99');
        $product->setStock(10);

        $item = new OrderItem();
        $item->setProduct($product);
        $item->setQuantity(2);
        $item->setUnitPrice('99.99');

        $order->addItem($item);

        $this->assertCount(1, $order->getItems());
        $this->assertEquals($order, $item->getOrder());
    }

    public function testCalculateTotal(): void
    {
        $order = new Order();
        
        $product1 = new Product();
        $product1->setName('Product 1');
        $product1->setPrice('50.00');
        $product1->setStock(10);

        $product2 = new Product();
        $product2->setName('Product 2');
        $product2->setPrice('25.50');
        $product2->setStock(10);

        $item1 = new OrderItem();
        $item1->setProduct($product1);
        $item1->setQuantity(2);
        $item1->setUnitPrice('50.00');

        $item2 = new OrderItem();
        $item2->setProduct($product2);
        $item2->setQuantity(3);
        $item2->setUnitPrice('25.50');

        $order->addItem($item1);
        $order->addItem($item2);
        $order->calculateTotal();

        // 2 * 50.00 + 3 * 25.50 = 100.00 + 76.50 = 176.50
        $this->assertEquals('176.50', $order->getTotal());
    }

    public function testMarkAsPaid(): void
    {
        $order = new Order();
        $order->setCustomerId('customer-123');

        $this->assertTrue($order->isPending());

        $order->markAsPaid();

        $this->assertEquals(Order::STATUS_PAID, $order->getStatus());
        $this->assertFalse($order->isPending());
    }

    public function testRemoveItem(): void
    {
        $order = new Order();
        $product = new Product();
        $product->setName('Test Product');
        $product->setPrice('99.99');
        $product->setStock(10);

        $item = new OrderItem();
        $item->setProduct($product);
        $item->setQuantity(1);
        $item->setUnitPrice('99.99');

        $order->addItem($item);
        $this->assertCount(1, $order->getItems());

        $order->removeItem($item);
        $this->assertCount(0, $order->getItems());
    }
}
