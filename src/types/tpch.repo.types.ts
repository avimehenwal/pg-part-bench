/** Types generated for queries found in "src/queries/tpch.repo.sql" */
import { PreparedQuery } from '@pgtyped/runtime';

export type NumberOrString = number | string;

/** 'GetTpchRevenueByMarketSegment' parameters type */
export type IGetTpchRevenueByMarketSegmentParams = void;

/** 'GetTpchRevenueByMarketSegment' return type */
export interface IGetTpchRevenueByMarketSegmentResult {
  market_segment: string;
  revenue: number | null;
}

/** 'GetTpchRevenueByMarketSegment' query type */
export interface IGetTpchRevenueByMarketSegmentQuery {
  params: IGetTpchRevenueByMarketSegmentParams;
  result: IGetTpchRevenueByMarketSegmentResult;
}

const getTpchRevenueByMarketSegmentIR: any = {"usedParamSet":{},"params":[],"statement":"SELECT\n  c.c_mktsegment AS market_segment,\n  sum(l.l_extendedprice * (1 - l.l_discount))::float8 AS revenue\nFROM tpch.customer AS c\nJOIN tpch.orders AS o\n  ON o.o_custkey = c.c_custkey\nJOIN tpch.lineitem AS l\n  ON l.l_orderkey = o.o_orderkey\nGROUP BY c.c_mktsegment\nORDER BY revenue DESC"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   c.c_mktsegment AS market_segment,
 *   sum(l.l_extendedprice * (1 - l.l_discount))::float8 AS revenue
 * FROM tpch.customer AS c
 * JOIN tpch.orders AS o
 *   ON o.o_custkey = c.c_custkey
 * JOIN tpch.lineitem AS l
 *   ON l.l_orderkey = o.o_orderkey
 * GROUP BY c.c_mktsegment
 * ORDER BY revenue DESC
 * ```
 */
export const getTpchRevenueByMarketSegment = new PreparedQuery<IGetTpchRevenueByMarketSegmentParams,IGetTpchRevenueByMarketSegmentResult>(getTpchRevenueByMarketSegmentIR);


/** 'GetOrderCountByRegion' parameters type */
export type IGetOrderCountByRegionParams = void;

/** 'GetOrderCountByRegion' return type */
export interface IGetOrderCountByRegionResult {
  order_count: number | null;
  region_name: string;
  total_revenue: number | null;
}

/** 'GetOrderCountByRegion' query type */
export interface IGetOrderCountByRegionQuery {
  params: IGetOrderCountByRegionParams;
  result: IGetOrderCountByRegionResult;
}

const getOrderCountByRegionIR: any = {"usedParamSet":{},"params":[],"statement":"SELECT\n  r.r_name AS region_name,\n  count(DISTINCT o.o_orderkey)::int4 AS order_count,\n  sum(o.o_totalprice)::float8 AS total_revenue\nFROM tpch.region AS r\nJOIN tpch.nation AS n\n  ON n.n_regionkey = r.r_regionkey\nJOIN tpch.customer AS c\n  ON c.c_nationkey = n.n_nationkey\nJOIN tpch.orders AS o\n  ON o.o_custkey = c.c_custkey\nGROUP BY r.r_name\nORDER BY total_revenue DESC"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   r.r_name AS region_name,
 *   count(DISTINCT o.o_orderkey)::int4 AS order_count,
 *   sum(o.o_totalprice)::float8 AS total_revenue
 * FROM tpch.region AS r
 * JOIN tpch.nation AS n
 *   ON n.n_regionkey = r.r_regionkey
 * JOIN tpch.customer AS c
 *   ON c.c_nationkey = n.n_nationkey
 * JOIN tpch.orders AS o
 *   ON o.o_custkey = c.c_custkey
 * GROUP BY r.r_name
 * ORDER BY total_revenue DESC
 * ```
 */
export const getOrderCountByRegion = new PreparedQuery<IGetOrderCountByRegionParams,IGetOrderCountByRegionResult>(getOrderCountByRegionIR);


/** 'GetTopSuppliersByRevenue' parameters type */
export interface IGetTopSuppliersByRevenueParams {
  limit?: NumberOrString | null | void;
}

/** 'GetTopSuppliersByRevenue' return type */
export interface IGetTopSuppliersByRevenueResult {
  nation_name: string;
  revenue: number | null;
  supplier_name: string;
}

/** 'GetTopSuppliersByRevenue' query type */
export interface IGetTopSuppliersByRevenueQuery {
  params: IGetTopSuppliersByRevenueParams;
  result: IGetTopSuppliersByRevenueResult;
}

const getTopSuppliersByRevenueIR: any = {"usedParamSet":{"limit":true},"params":[{"name":"limit","required":false,"transform":{"type":"scalar"},"locs":[{"a":320,"b":325}]}],"statement":"SELECT\n  s.s_name AS supplier_name,\n  n.n_name AS nation_name,\n  sum(l.l_extendedprice * (1 - l.l_discount))::float8 AS revenue\nFROM tpch.supplier AS s\nJOIN tpch.nation AS n\n  ON n.n_nationkey = s.s_nationkey\nJOIN tpch.lineitem AS l\n  ON l.l_suppkey = s.s_suppkey\nGROUP BY s.s_name, n.n_name\nORDER BY revenue DESC\nLIMIT :limit"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   s.s_name AS supplier_name,
 *   n.n_name AS nation_name,
 *   sum(l.l_extendedprice * (1 - l.l_discount))::float8 AS revenue
 * FROM tpch.supplier AS s
 * JOIN tpch.nation AS n
 *   ON n.n_nationkey = s.s_nationkey
 * JOIN tpch.lineitem AS l
 *   ON l.l_suppkey = s.s_suppkey
 * GROUP BY s.s_name, n.n_name
 * ORDER BY revenue DESC
 * LIMIT :limit
 * ```
 */
export const getTopSuppliersByRevenue = new PreparedQuery<IGetTopSuppliersByRevenueParams,IGetTopSuppliersByRevenueResult>(getTopSuppliersByRevenueIR);


