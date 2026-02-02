<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20250202000001 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Seed initial products';
    }

    public function up(Schema $schema): void
    {
        $products = [
            ['Laptop HP Pavilion', 'Laptop HP Pavilion 15.6" Intel Core i5', '899.99', 15],
            ['Mouse Logitech MX Master', 'Mouse inalámbrico ergonómico', '99.99', 50],
            ['Teclado Mecánico RGB', 'Teclado mecánico con switches azules', '149.99', 30],
            ['Monitor Samsung 27"', 'Monitor LED Full HD 27 pulgadas', '299.99', 20],
            ['Webcam Logitech C920', 'Webcam Full HD 1080p', '79.99', 40],
            ['Auriculares Sony WH-1000XM4', 'Auriculares con cancelación de ruido', '349.99', 25],
            ['SSD Samsung 1TB', 'Disco sólido NVMe M.2 1TB', '129.99', 60],
            ['RAM Corsair 16GB', 'Memoria RAM DDR4 3200MHz 16GB', '89.99', 45],
            ['Silla Gamer', 'Silla ergonómica para gaming', '299.99', 10],
            ['Escritorio Ajustable', 'Escritorio sit-stand eléctrico', '599.99', 8]
        ];

        foreach ($products as $product) {
            $this->addSql(
                'INSERT INTO products (name, description, price, stock) VALUES (?, ?, ?, ?)',
                $product
            );
        }
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DELETE FROM products');
    }
}
