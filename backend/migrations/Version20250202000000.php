<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20250202000000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Create products, orders and order_items tables';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE products (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            description TEXT,
            price NUMERIC(10, 2) NOT NULL,
            stock INTEGER NOT NULL,
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        )');

        $this->addSql('CREATE TABLE orders (
            id SERIAL PRIMARY KEY,
            customer_id VARCHAR(100) NOT NULL,
            status VARCHAR(20) NOT NULL DEFAULT \'pending\',
            total NUMERIC(10, 2) NOT NULL DEFAULT 0,
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        )');

        $this->addSql('CREATE TABLE order_items (
            id SERIAL PRIMARY KEY,
            order_id INTEGER NOT NULL,
            product_id INTEGER NOT NULL,
            quantity INTEGER NOT NULL,
            unit_price NUMERIC(10, 2) NOT NULL,
            FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
            FOREIGN KEY (product_id) REFERENCES products(id)
        )');

        $this->addSql('CREATE INDEX idx_orders_customer ON orders(customer_id)');
        $this->addSql('CREATE INDEX idx_order_items_order ON order_items(order_id)');
        $this->addSql('CREATE INDEX idx_order_items_product ON order_items(product_id)');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE order_items');
        $this->addSql('DROP TABLE orders');
        $this->addSql('DROP TABLE products');
    }
}
