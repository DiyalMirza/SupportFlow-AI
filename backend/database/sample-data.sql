-- Fictional sample data only. Run schema.sql first.

INSERT INTO customers (full_name, email)
VALUES
    ('Ali Khan', 'ali@example.com'),
    ('Sara Ahmed', 'sara@example.com')
ON CONFLICT (email) DO NOTHING;

INSERT INTO orders (customer_id, order_status, total_amount, tracking_number)
SELECT customer_id, 'SHIPPED', 4500.00, 'TS-DEMO-1001'
FROM customers WHERE email = 'ali@example.com'
AND NOT EXISTS (
    SELECT 1 FROM orders WHERE tracking_number = 'TS-DEMO-1001'
);

INSERT INTO orders (customer_id, order_status, total_amount, tracking_number)
SELECT customer_id, 'PROCESSING', 7200.00, NULL
FROM customers WHERE email = 'sara@example.com'
AND NOT EXISTS (
    SELECT 1 FROM orders WHERE customer_id = customers.customer_id AND order_status = 'PROCESSING'
);
