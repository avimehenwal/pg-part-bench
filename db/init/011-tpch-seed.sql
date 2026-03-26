INSERT INTO tpch.region (r_regionkey, r_name, r_comment)
VALUES
  (0, 'AFRICA', 'TPC-H sample region'),
  (1, 'AMERICA', 'TPC-H sample region'),
  (2, 'ASIA', 'TPC-H sample region');

INSERT INTO tpch.nation (n_nationkey, n_name, n_regionkey, n_comment)
VALUES
  (0, 'ALGERIA', 0, 'TPC-H sample nation'),
  (1, 'BRAZIL', 1, 'TPC-H sample nation'),
  (2, 'CANADA', 1, 'TPC-H sample nation'),
  (3, 'INDIA', 2, 'TPC-H sample nation');

INSERT INTO tpch.supplier (
  s_suppkey,
  s_name,
  s_address,
  s_nationkey,
  s_phone,
  s_acctbal,
  s_comment
)
VALUES
  (1, 'Supplier#000000001', '17 Lime Street', 1, '10-555-0101', 1500.00, 'Fast moving supplier'),
  (2, 'Supplier#000000002', '42 Cedar Avenue', 2, '10-555-0102', 800.00, 'Steady supplier'),
  (3, 'Supplier#000000003', '88 Lotus Road', 3, '10-555-0103', 1200.00, 'High capacity supplier');

INSERT INTO tpch.customer (
  c_custkey,
  c_name,
  c_address,
  c_nationkey,
  c_phone,
  c_acctbal,
  c_mktsegment,
  c_comment
)
VALUES
  (1, 'Customer#000000001', '101 Main Street', 1, '20-555-0101', 2500.00, 'AUTOMOBILE', 'Long-term account'),
  (2, 'Customer#000000002', '202 River Road', 2, '20-555-0102', 1750.00, 'BUILDING', 'Prefers scheduled orders'),
  (3, 'Customer#000000003', '303 Sunset Blvd', 3, '20-555-0103', 3100.00, 'AUTOMOBILE', 'High value customer');

INSERT INTO tpch.part (
  p_partkey,
  p_name,
  p_mfgr,
  p_brand,
  p_type,
  p_size,
  p_container,
  p_retailprice,
  p_comment
)
VALUES
  (1, 'Widget-XL', 'Manufacturer#1', 'Brand#11', 'STANDARD BRASS', 5, 'SM CASE', 901.00, 'Sample part'),
  (2, 'Widget-Pro', 'Manufacturer#1', 'Brand#12', 'ECONOMY ANODIZED STEEL', 10, 'MED BOX', 1200.00, 'Sample part'),
  (3, 'Sensor-Max', 'Manufacturer#2', 'Brand#21', 'PROMO COPPER', 15, 'LG BOX', 700.00, 'Sample part');

INSERT INTO tpch.partsupp (
  ps_partkey,
  ps_suppkey,
  ps_availqty,
  ps_supplycost,
  ps_comment
)
VALUES
  (1, 1, 500, 400.00, 'Primary source'),
  (2, 1, 300, 750.00, 'Premium stock'),
  (2, 2, 250, 720.00, 'Secondary source'),
  (3, 3, 600, 300.00, 'Best margin');

INSERT INTO tpch.orders (
  o_orderkey,
  o_custkey,
  o_orderstatus,
  o_totalprice,
  o_orderdate,
  o_orderpriority,
  o_clerk,
  o_shippriority,
  o_comment
)
VALUES
  (1001, 1, 'O', 2150.00, '2026-01-10', '1-URGENT', 'Clerk#000000001', 0, 'Automobile order'),
  (1002, 2, 'F', 1800.00, '2026-01-14', '2-HIGH', 'Clerk#000000002', 0, 'Building order'),
  (1003, 3, 'O', 3200.00, '2026-01-20', '3-MEDIUM', 'Clerk#000000003', 0, 'Expansion order');

INSERT INTO tpch.lineitem (
  l_orderkey,
  l_partkey,
  l_suppkey,
  l_linenumber,
  l_quantity,
  l_extendedprice,
  l_discount,
  l_tax,
  l_returnflag,
  l_linestatus,
  l_shipdate,
  l_commitdate,
  l_receiptdate,
  l_shipinstruct,
  l_shipmode,
  l_comment
)
VALUES
  (1001, 1, 1, 1, 2.00, 1802.00, 0.05, 0.07, 'N', 'O', '2026-01-12', '2026-01-11', '2026-01-15', 'DELIVER IN PERSON', 'AIR', 'First lineitem'),
  (1001, 2, 1, 2, 1.00, 1200.00, 0.02, 0.06, 'N', 'O', '2026-01-13', '2026-01-12', '2026-01-16', 'NONE', 'TRUCK', 'Second lineitem'),
  (1002, 2, 2, 1, 1.00, 1200.00, 0.10, 0.05, 'R', 'F', '2026-01-16', '2026-01-15', '2026-01-20', 'DELIVER IN PERSON', 'MAIL', 'Finished order'),
  (1003, 3, 3, 1, 4.00, 2800.00, 0.08, 0.04, 'N', 'O', '2026-01-22', '2026-01-21', '2026-01-27', 'TAKE BACK RETURN', 'SHIP', 'Large order'),
  (1003, 1, 1, 2, 1.00, 901.00, 0.00, 0.03, 'N', 'O', '2026-01-22', '2026-01-21', '2026-01-26', 'NONE', 'AIR', 'Add-on order');