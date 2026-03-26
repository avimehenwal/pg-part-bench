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

-- Data is seeded separately via: pnpm db:seed