USE VectorSearchDB;
GO

INSERT INTO dbo.Documents (Text, Meta)
SELECT
    CONCAT(
        ISNULL(JSON_VALUE(p.value, '$.products.title'), ''), ' ',
        ISNULL(JSON_VALUE(p.value, '$.products.description'), ''), ' ',
        ISNULL(JSON_VALUE(p.value, '$.products.sku'), ''), ' ',
        ISNULL(JSON_VALUE(p.value, '$.products.fina_name'), '')
    ) AS Text,
    JSON_QUERY(p.value, '$.products') AS Meta
FROM dbo.JsonStaging s
CROSS APPLY OPENJSON(s.JsonData, '$.points') p;
GO
