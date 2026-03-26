CREATE TABLE public.time_series_data (
  device_id integer NOT NULL,
  time timestamptz NOT NULL,
  cpu_usage double precision,
  temperature double precision,
  status text,
  PRIMARY KEY (device_id, time)
);

CREATE INDEX idx_time_series_data_time ON public.time_series_data (time DESC);

INSERT INTO public.time_series_data (device_id, time, cpu_usage, temperature, status)
VALUES
  (1, '2026-03-25 08:00:00+00', 35.4, 61.2, 'healthy'),
  (1, '2026-03-25 08:15:00+00', 41.8, 62.5, 'healthy'),
  (1, '2026-03-25 08:30:00+00', 68.7, 69.1, 'warning'),
  (1, '2026-03-25 08:45:00+00', 72.2, 71.6, 'warning'),
  (1, '2026-03-25 09:00:00+00', 55.1, 66.8, 'healthy'),
  (2, '2026-03-25 08:00:00+00', 22.3, 57.1, 'healthy'),
  (2, '2026-03-25 08:15:00+00', 24.9, 57.8, 'healthy'),
  (2, '2026-03-25 08:30:00+00', 81.5, 75.3, 'critical'),
  (2, '2026-03-25 08:45:00+00', 77.0, 73.7, 'critical'),
  (2, '2026-03-25 09:00:00+00', 39.6, 60.0, 'healthy'),
  (3, '2026-03-25 08:00:00+00', 50.0, 63.2, 'healthy'),
  (3, '2026-03-25 08:15:00+00', 51.7, 63.8, 'healthy'),
  (3, '2026-03-25 08:30:00+00', 54.2, 64.4, 'healthy'),
  (3, '2026-03-25 08:45:00+00', 58.4, 65.1, 'healthy'),
  (3, '2026-03-25 09:00:00+00', 61.9, 66.3, 'warning');