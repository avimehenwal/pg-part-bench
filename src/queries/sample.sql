/* @name getAllTablesNamesInPublicSchema */
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_type = 'BASE TABLE';



/* 
    @name getTsDateByDeviceId
 */
SELECT tsd.* FROM public.time_series_data AS tsd WHERE tsd.device_id = :deviceId;
