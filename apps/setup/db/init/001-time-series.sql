CREATE TABLE public.time_series_data (
  device_id integer NOT NULL,
  time timestamptz NOT NULL,
  cpu_usage numeric(7, 3),
  temperature numeric(6, 3),
  status text,
  PRIMARY KEY (device_id, time)
);

CREATE INDEX idx_time_series_data_time ON public.time_series_data (time DESC);
CREATE INDEX idx_time_series_data_device_time ON public.time_series_data (device_id, time DESC);

CREATE UNLOGGED TABLE public.time_series_seed_stage (
  device_id integer NOT NULL,
  time timestamptz NOT NULL,
  cpu_usage numeric(7, 3),
  temperature numeric(6, 3),
  status text,
  PRIMARY KEY (device_id, time)
);

-- Target volume: 200,000,000 rows (20,000 devices x 10,000 minute-level readings).
-- The unlogged staging table reduces WAL overhead while generating this volume.
INSERT INTO public.time_series_seed_stage (device_id, time, cpu_usage, temperature, status)
SELECT
  d.device_id,
  timestamptz '2026-01-01 00:00:00+00' + (s.reading_offset * interval '1 minute') AS time,
  round((20 + random() * 80)::numeric, 3) AS cpu_usage,
  round((30 + random() * 50)::numeric, 3) AS temperature,
  CASE
    WHEN random() < 0.03 THEN 'critical'
    WHEN random() < 0.16 THEN 'warning'
    ELSE 'healthy'
  END AS status
FROM generate_series(1, 20000) AS d(device_id)
CROSS JOIN generate_series(0, 9999) AS s(reading_offset);

INSERT INTO public.time_series_data (device_id, time, cpu_usage, temperature, status)
SELECT
  stage.device_id,
  stage.time,
  stage.cpu_usage,
  stage.temperature,
  stage.status
FROM public.time_series_seed_stage AS stage;