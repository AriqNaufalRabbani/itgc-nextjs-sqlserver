-- Create database and table, then seed 15,000 rows
IF DB_ID('itgcdb') IS NULL
BEGIN
  CREATE DATABASE itgcdb;
END
GO
USE itgcdb;
GO
IF OBJECT_ID('dbo.controls','U') IS NOT NULL
  DROP TABLE dbo.controls;
GO
CREATE TABLE dbo.controls (
  id INT IDENTITY(1,1) PRIMARY KEY,
  control_name NVARCHAR(200),
  owner NVARCHAR(100),
  status NVARCHAR(50)
);
GO
SET NOCOUNT ON;
DECLARE @i INT = 1;
WHILE @i <= 15000
BEGIN
  INSERT INTO dbo.controls (control_name, owner, status)
  VALUES (CONCAT('Control-', @i), CONCAT('Owner ', @i % 200), CASE WHEN @i % 2 = 0 THEN 'Compliant' ELSE 'Non-Compliant' END);
  SET @i = @i + 1;
END
GO
