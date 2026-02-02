<?php

namespace App\Service;

use App\Entity\Product;
use App\Repository\ProductRepository;
use Symfony\Component\Validator\Validator\ValidatorInterface;

class ProductService
{
    public function __construct(
        private ProductRepository $productRepository,
        private ValidatorInterface $validator
    ) {
    }

    public function createProduct(array $data): Product
    {
        $product = new Product();
        $product->setName($data['name']);
        $product->setDescription($data['description'] ?? null);
        $product->setPrice($data['price']);
        $product->setStock($data['stock']);

        $errors = $this->validator->validate($product);
        if (count($errors) > 0) {
            throw new \RuntimeException('Validation failed: ' . (string) $errors);
        }

        $this->productRepository->save($product, true);

        return $product;
    }

    public function listProducts(?string $search = null, ?string $sort = 'name', int $page = 1, int $limit = 10): array
    {
        $products = $this->productRepository->findWithFilters($search, $sort, $page, $limit);
        $total = $this->productRepository->countWithSearch($search);

        return [
            'data' => $products,
            'page' => $page,
            'limit' => $limit,
            'total' => $total,
            'pages' => (int) ceil($total / $limit)
        ];
    }

    public function getProduct(int $id): ?Product
    {
        return $this->productRepository->find($id);
    }
}
