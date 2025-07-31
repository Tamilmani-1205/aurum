# Environment Configuration Setup

This document explains how to configure environment variables for the Aurum Backend application.

## Quick Setup

1. **Copy the environment template**:
   ```bash
   cp env.example .env
   ```

2. **Update the values** in `.env` file with your actual configuration

3. **Start the application**:
   ```bash
   mvn spring-boot:run
   ```

## Environment Variables

### Server Configuration
- `SERVER_PORT`: Application server port (default: 8080)

### Database Configuration
- `DB_HOST`: Database host (default: localhost)
- `DB_PORT`: Database port (default: 5432)
- `DB_NAME`: Database name (default: aurum_db)
- `DB_USERNAME`: Database username (default: postgres)
- `DB_PASSWORD`: Database password (default: root)
- `DB_DRIVER_CLASS`: Database driver class (default: org.postgresql.Driver)

### JPA Configuration
- `JPA_HIBERNATE_DDL_AUTO`: Hibernate DDL auto mode (default: none)

### Flyway Configuration
- `FLYWAY_ENABLED`: Enable Flyway migrations (default: true)
- `FLYWAY_LOCATIONS`: Flyway migration locations (default: classpath:db/migration)

### File Upload Configuration
- `MULTIPART_MAX_FILE_SIZE`: Maximum file size for uploads (default: 10MB)
- `MULTIPART_MAX_REQUEST_SIZE`: Maximum request size (default: 10MB)

### AWS S3 Configuration
- `AWS_S3_BUCKET_NAME`: S3 bucket name for product images (default: aurum-product-images)
- `AWS_S3_REGION`: AWS region (default: us-east-1)
- `AWS_ACCESS_KEY`: AWS access key ID
- `AWS_SECRET_KEY`: AWS secret access key

### Environment
- `NODE_ENV`: Environment type (default: development)

## Example .env File

```bash
# Server Configuration
SERVER_PORT=8080

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=aurum_db
DB_USERNAME=postgres
DB_PASSWORD=your-secure-password
DB_DRIVER_CLASS=org.postgresql.Driver

# JPA Configuration
JPA_HIBERNATE_DDL_AUTO=none

# Flyway Configuration
FLYWAY_ENABLED=true
FLYWAY_LOCATIONS=classpath:db/migration

# File Upload Configuration
MULTIPART_MAX_FILE_SIZE=10MB
MULTIPART_MAX_REQUEST_SIZE=10MB

# AWS S3 Configuration
AWS_S3_BUCKET_NAME=aurum-product-images
AWS_S3_REGION=us-east-1
AWS_ACCESS_KEY=AKIAIOSFODNN7EXAMPLE
AWS_SECRET_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY

# Environment
NODE_ENV=development
```

## Production Configuration

For production environments, consider the following:

### Security
- Use strong, unique passwords for database
- Store AWS credentials securely (use IAM roles when possible)
- Use environment-specific database names
- Consider using AWS Secrets Manager or similar for sensitive data

### Performance
- Adjust file upload limits based on requirements
- Configure appropriate database connection pools
- Set appropriate JPA settings for production

### Example Production .env
```bash
SERVER_PORT=8080
DB_HOST=production-db-host
DB_PORT=5432
DB_NAME=aurum_production
DB_USERNAME=aurum_user
DB_PASSWORD=very-secure-production-password
JPA_HIBERNATE_DDL_AUTO=validate
FLYWAY_ENABLED=true
MULTIPART_MAX_FILE_SIZE=50MB
MULTIPART_MAX_REQUEST_SIZE=50MB
AWS_S3_BUCKET_NAME=aurum-production-images
AWS_S3_REGION=us-east-1
AWS_ACCESS_KEY=production-access-key
AWS_SECRET_KEY=production-secret-key
NODE_ENV=production
```

## Docker Configuration

When running in Docker, you can pass environment variables:

```bash
docker run -e DB_HOST=db-container -e DB_PASSWORD=password aurum-backend
```

Or use a docker-compose file:

```yaml
version: '3.8'
services:
  aurum-backend:
    build: .
    environment:
      - DB_HOST=postgres
      - DB_PASSWORD=password
      - AWS_ACCESS_KEY=${AWS_ACCESS_KEY}
      - AWS_SECRET_KEY=${AWS_SECRET_KEY}
    depends_on:
      - postgres
  
  postgres:
    image: postgres:13
    environment:
      - POSTGRES_DB=aurum_db
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
```

## Troubleshooting

### Common Issues

1. **Database Connection Failed**:
   - Check `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USERNAME`, `DB_PASSWORD`
   - Ensure database is running and accessible

2. **AWS S3 Access Denied**:
   - Verify `AWS_ACCESS_KEY` and `AWS_SECRET_KEY`
   - Check IAM permissions for S3 bucket access

3. **File Upload Fails**:
   - Check `MULTIPART_MAX_FILE_SIZE` and `MULTIPART_MAX_REQUEST_SIZE`
   - Ensure sufficient disk space

4. **Port Already in Use**:
   - Change `SERVER_PORT` to an available port
   - Check if another application is using the port

### Validation

You can validate your environment configuration by running:

```bash
# Check if all required variables are set
env | grep -E "(DB_|AWS_|SERVER_)"

# Test database connection
psql -h $DB_HOST -p $DB_PORT -U $DB_USERNAME -d $DB_NAME -c "SELECT 1;"

# Test AWS credentials
aws sts get-caller-identity
```

## Notes

- All environment variables have default values in `application.yaml`
- The application will use defaults if environment variables are not set
- Sensitive information should never be committed to version control
- Use `.env` files for local development only
- For production, use proper secrets management solutions 