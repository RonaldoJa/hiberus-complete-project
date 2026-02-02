<?php

namespace App\Tests\Entity;

use App\Entity\Product;
use PHPUnit\Framework\TestCase;

class ProductTest extends TestCase
{
    public function testProductCreation(): void
    {
        $product = new Product();
        $product->setName('Test Product');
        $product->setDescription('Test Description');
        $product->setPrice('99.99');
        $product->setStock(10);

        $this->assertEquals('Test Product', $product->getName());
        $this->assertEquals('Test Description', $product->getDescription());
        $this->assertEquals('99.99', $product->getPrice());
        $this->assertEquals(10, $product->getStock());
        $this->assertInstanceOf(\DateTimeInterface::class, $product->getCreatedAt());
    }

    public function testDecreaseStock(): void
    {
        $product = new Product();
        $product->setName('Test Product');
        $product->setPrice('99.99');
        $product->setStock(10);

        $product->decreaseStock(3);

        $this->assertEquals(7, $product->getStock());
    }

    public function testDecreaseStockThrowsException(): void
    {
        $product = new Product();
        $product->setName('Test Product');
        $product->setPrice('99.99');
        $product->setStock(5);

        $this->expectException(\RuntimeException::class);
        $this->expectExceptionMessage('Insufficient stock');

        $product->decreaseStock(10);
    }
}
