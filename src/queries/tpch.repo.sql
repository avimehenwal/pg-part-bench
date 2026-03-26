/* @name getTpchRevenueByMarketSegment */
SELECT
  c.c_mktsegment AS market_segment,
  sum(l.l_extendedprice * (1 - l.l_discount))::float8 AS revenue
FROM tpch.customer AS c
JOIN tpch.orders AS o
  ON o.o_custkey = c.c_custkey
JOIN tpch.lineitem AS l
  ON l.l_orderkey = o.o_orderkey
GROUP BY c.c_mktsegment
ORDER BY revenue DESC;

/* @name getOrderCountByRegion */
SELECT
  r.r_name AS region_name,
  count(DISTINCT o.o_orderkey)::int4 AS order_count,
  sum(o.o_totalprice)::float8 AS total_revenue
FROM tpch.region AS r
JOIN tpch.nation AS n
  ON n.n_regionkey = r.r_regionkey
JOIN tpch.customer AS c
  ON c.c_nationkey = n.n_nationkey
JOIN tpch.orders AS o
  ON o.o_custkey = c.c_custkey
GROUP BY r.r_name
ORDER BY total_revenue DESC;

/* @name getTopSuppliersByRevenue */
SELECT
  s.s_name AS supplier_name,
  n.n_name AS nation_name,
  sum(l.l_extendedprice * (1 - l.l_discount))::float8 AS revenue
FROM tpch.supplier AS s
JOIN tpch.nation AS n
  ON n.n_nationkey = s.s_nationkey
JOIN tpch.lineitem AS l
  ON l.l_suppkey = s.s_suppkey
GROUP BY s.s_name, n.n_name
ORDER BY revenue DESC
LIMIT :limit;