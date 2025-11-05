# Running the SQL script (init.sql)

Use any SQL client or `sqlcmd`. Example with `sqlcmd`:

```bash
# If SQL Server is running locally and SA password is YourStrong!Passw0rd
sqlcmd -S localhost -U sa -P "YourStrong!Passw0rd" -i sql/init.sql
```
