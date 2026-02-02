<?php

namespace App\Tests\Service;

use App\Entity\Product;
use App\Repository\ProductRepository;
use App\Service\ProductService;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Validator\Validator\ValidatorInterface;
use Symfony\Component\Validator\ConstraintViolationList;

class ProductServiceTest extends TestCase
{
    private ProductRepository $productRepository;
    private ValidatorInterface $validator;
    private ProductService $productService;

    protected function setUp(): void
    {
        $this->productRepository = $this->createMock(ProductRepository::class);
        $this->validator = $this->createMock(ValidatorInterface::class);
        $this->productService = new ProductService(
            $this->productRepository,
            $this->validator
        );
    }

    public function testCreateProduct(): void
    {
        $data = [
            'name' => 'Test Product',
            'description' => 'Test Description',
            'price' => '99.99',
            'stock' => 10
        ];

        $this->validator
            ->expects($this->once())
            ->method('validate')
            ->willReturn(new ConstraintViolationList());

        $this->productRepository
            ->expects($this->once())
            ->method('save')
            ->with($this->isInstanceOf(Product::class), true);

        $product = $this->productService->createProduct($data);

        $this->assertInstanceOf(Product::class, $product);
        $this->assertEquals('Test Product', $product->getName());
        $this->assertEquals('99.99', $product->getPrice());
        $this->assertEquals(10, $product->getStock());
    }

    public function testListProducts(): void
    {
        $products = [
            $this->createProduct(1, 'Product 1'),
            $this->createProduct(2, 'Product 2')
        ];

        $this->productRepository
            ->expects($this->once())
            ->method('findWithFilters')
            ->with(null, 'name', 1, 10)
            ->willReturn($products);

        $this->productRepository
            ->expects($this->once())
            ->method('count')
            ->with(null)
            ->willReturn(2);

        $result = $this->productService->listProducts(null, 'name', 1, 10);

        $this->assertIsArray($result);
        $this->assertCount(2, $result['data']);
        $this->assertEquals(1, $result['page']);
        $this->assertEquals(2, $result['total']);
    }

    public function testGetProduct(): void
    {
        $product = $this->createProduct(1, 'Test Product');

        $this->productRepository
            ->expects($this->once())
            ->method('find')
            ->with(1)
            ->willReturn($product);

        $result = $this->productService->getProduct(1);

        $this->assertInstanceOf(Product::class, $result);
        $this->assertEquals('Test Product', $result->getName());
    }

    public function testGetProductNotFound(): void
    {
        $this->productRepository
            ->expects($this->once())
            ->method('find')
            ->with(999)
            ->willReturn(null);

        $result = $this->productService->getProduct(999);

        $this->assertNull($result);
    }

    private function createProduct(int $id, string $name): Product
    {
        $product = new Product();
        $reflection = new \ReflectionClass($product);
        $property = $reflection->getProperty('id');
        $property->setAccessible(true);
        $property->setValue($product, $id);
        
        $product->setName($name);
        $product->setPrice('99.99');
        $product->setStock(10);

        return $product;
    }
}
