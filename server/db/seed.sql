INSERT INTO restaurants (name, cuisine, rating, latitude, longitude) VALUES
  ('Dastarkhan', 'kazakh', 4.6, 51.1694, 71.4491),
  ('Sushi Wave', 'japanese', 4.3, 51.1282, 71.4304),
  ('Pizza Napoli', 'italian', 4.1, 51.1801, 71.4460);

INSERT INTO menu_items (restaurant_id, name, price) VALUES
  (1, 'Beshbarmak', 3200.00),
  (1, 'Baursak (portion)', 900.00),
  (2, 'Philadelphia Roll', 2500.00),
  (2, 'Miso Soup', 800.00),
  (3, 'Margherita', 2800.00),
  (3, 'Pepperoni', 3100.00);

INSERT INTO orders (restaurant_id, customer_name, courier_name, status, delivery_address) VALUES
  (1, 'Aidana Serikova', 'Yerlan T.', 'delivered', 'Kabanbay Batyr Ave 53, Astana'),
  (2, 'Dias Nurlanov', NULL, 'pending', 'Turan Ave 37, Astana'),
  (3, 'Madina Akhmetova', 'Serik B.', 'on_the_way', 'Mangilik El Ave 55/20, Astana');

INSERT INTO order_items (order_id, menu_item_id, quantity) VALUES
  (1, 1, 2),
  (1, 2, 1),
  (2, 3, 3),
  (3, 5, 1),
  (3, 6, 2);