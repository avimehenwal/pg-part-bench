CREATE SCHEMA IF NOT EXISTS partman;
CREATE EXTENSION IF NOT EXISTS pg_partman WITH SCHEMA partman;

CREATE TABLE public.time_series_data_partman (
  device_id integer NOT NULL,
  time timestamptz NOT NULL,
  cpu_usage numeric(7, 3),
  temperature numeric(6, 3),
  status text,
  PRIMARY KEY (device_id, time)
) PARTITION BY RANGE (time);

SELECT partman.create_parent(
  p_parent_table => 'public.time_series_data_partman',
  p_control => 'time',
  p_interval => '1 day',
  p_type => 'range',
  p_premake => 14
);

-- Backfill a representative subset from the large unpartitioned table.
INSERT INTO public.time_series_data_partman (device_id, time, cpu_usage, temperature, status)
SELECT
  tsd.device_id,
  tsd.time,
  tsd.cpu_usage,
  tsd.temperature,
  tsd.status
FROM public.time_series_data AS tsd
WHERE tsd.device_id <= 500;