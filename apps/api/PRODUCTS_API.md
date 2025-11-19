# Products API Documentation

## Overview
Complete CRUD API for managing products with advanced filtering, pagination, search, and role-based access control.

## Features Implemented

- ✅ List products with pagination, filtering, and search
- ✅ Get single product with reviews and average rating
- ✅ Create product (admin only)
- ✅ Update product (admin only)
- ✅ Delete product (admin only)
- ✅ Price range filtering
- ✅ Category filtering
- ✅ Full-text search
- ✅ Sorting by multiple fields
- ✅ Request validation with DTOs

## API Endpoints

### 1. List Products (Public)

**GET** `/products`

List all products with optional filtering, search, pagination, and sorting.

**Query Parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 10 | Items per page (max 100) |
| search | string | - | Search in name and description |
| categoryId | string | - | Filter by category UUID |
| minPrice | number | - | Minimum price filter |
| maxPrice | number | - | Maximum price filter |
| isActive | boolean | true | Filter by active status |
| sortBy | string | createdAt | Sort field (name, price, createdAt) |
| sortOrder | string | desc | Sort order (asc, desc) |

**Example Request:**
```bash
GET /products?page=1&limit=10&search=onesie&minPrice=20&maxPrice=50
```

**Example Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "Organic Cotton Baby Onesie",
      "slug": "organic-cotton-baby-onesie",
      "description": "Soft and comfortable organic cotton onesie for babies",
      "price": "24.99",
      "stock": 50,
      "categoryId": "uuid",
      "images": ["/images/products/onesie-1.jpg"],
      "isActive": true,
      "createdAt": "2025-11-19T...",
      "updatedAt": "2025-11-19T...",
      "category": {
        "id": "uuid",
        "name": "Baby Clothes",
        "slug": "baby-clothes"
      }
    }
  ],
  "meta": {
    "total": 8,
    "page": 1,
    "limit": 10,
    "totalPages": 1
  }
}
```

### 2. Get Single Product (Public)

**GET** `/products/:id`

Get detailed information about a specific product including reviews and average rating.

**Example Request:**
```bash
GET /products/uuid
```

**Example Response:**
```json
{
  "id": "uuid",
  "name": "Organic Cotton Baby Onesie",
  "slug": "organic-cotton-baby-onesie",
  "description": "Soft and comfortable organic cotton onesie for babies",
  "price": "24.99",
  "stock": 50,
  "categoryId": "uuid",
  "images": ["/images/products/onesie-1.jpg"],
  "isActive": true,
  "createdAt": "2025-11-19T...",
  "updatedAt": "2025-11-19T...",
  "category": {
    "id": "uuid",
    "name": "Baby Clothes",
    "slug": "baby-clothes",
    "description": "Clothing for babies"
  },
  "reviews": [
    {
      "id": "uuid",
      "rating": 5,
      "title": "Great product!",
      "comment": "Very soft and comfortable",
      "createdAt": "2025-11-19T...",
      "user": {
        "name": "John Doe"
      }
    }
  ],
  "averageRating": 4.5,
  "reviewCount": 12
}
```

**Error Response (404):**
```json
{
  "statusCode": 404,
  "message": "Product with ID uuid not found",
  "error": "Not Found"
}
```

### 3. Create Product (Admin Only)

**POST** `/products`

Create a new product. Requires admin authentication.

**Headers:**
```
Authorization: Bearer <admin-access-token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Organic Cotton Baby Onesie",
  "slug": "organic-cotton-baby-onesie",
  "description": "Soft and comfortable organic cotton onesie for babies",
  "price": 24.99,
  "stock": 50,
  "categoryId": "uuid",
  "images": ["https://example.com/image1.jpg"],
  "isActive": true
}
```

**Field Validation:**
- `name`: Required, string
- `slug`: Required, string, unique
- `description`: Required, string
- `price`: Required, positive number
- `stock`: Required, integer >= 0
- `categoryId`: Required, valid UUID
- `images`: Optional, array of strings
- `isActive`: Optional, boolean (default: true)

**Example Response (201):**
```json
{
  "id": "uuid",
  "name": "Organic Cotton Baby Onesie",
  "slug": "organic-cotton-baby-onesie",
  "description": "Soft and comfortable organic cotton onesie for babies",
  "price": "24.99",
  "stock": 50,
  "categoryId": "uuid",
  "images": ["https://example.com/image1.jpg"],
  "isActive": true,
  "createdAt": "2025-11-19T...",
  "updatedAt": "2025-11-19T...",
  "category": {
    "id": "uuid",
    "name": "Baby Clothes",
    "slug": "baby-clothes"
  }
}
```

**Error Responses:**
- `401 Unauthorized`: Missing or invalid token
- `403 Forbidden`: User is not an admin
- `400 Bad Request`: Validation errors

### 4. Update Product (Admin Only)

**PATCH** `/products/:id`

Update an existing product. All fields are optional. Requires admin authentication.

**Headers:**
```
Authorization: Bearer <admin-access-token>
Content-Type: application/json
```

**Request Body (all fields optional):**
```json
{
  "name": "Updated Product Name",
  "price": 29.99,
  "stock": 75,
  "isActive": false
}
```

**Example Response (200):**
```json
{
  "id": "uuid",
  "name": "Updated Product Name",
  "slug": "organic-cotton-baby-onesie",
  "description": "Soft and comfortable organic cotton onesie for babies",
  "price": "29.99",
  "stock": 75,
  "categoryId": "uuid",
  "images": ["https://example.com/image1.jpg"],
  "isActive": false,
  "createdAt": "2025-11-19T...",
  "updatedAt": "2025-11-19T...",
  "category": {
    "id": "uuid",
    "name": "Baby Clothes",
    "slug": "baby-clothes"
  }
}
```

**Error Responses:**
- `401 Unauthorized`: Missing or invalid token
- `403 Forbidden`: User is not an admin
- `404 Not Found`: Product does not exist
- `400 Bad Request`: Validation errors

### 5. Delete Product (Admin Only)

**DELETE** `/products/:id`

Delete a product. Requires admin authentication.

**Headers:**
```
Authorization: Bearer <admin-access-token>
```

**Example Response (200):**
```json
{
  "message": "Product deleted successfully"
}
```

**Error Responses:**
- `401 Unauthorized`: Missing or invalid token
- `403 Forbidden`: User is not an admin
- `404 Not Found`: Product does not exist

## Usage Examples

### Get All Products
```bash
curl http://localhost:3001/products
```

### Search Products
```bash
curl "http://localhost:3001/products?search=onesie&page=1&limit=10"
```

### Filter by Price Range
```bash
curl "http://localhost:3001/products?minPrice=20&maxPrice=50"
```

### Filter by Category
```bash
curl "http://localhost:3001/products?categoryId=uuid&sortBy=price&sortOrder=asc"
```

### Get Single Product
```bash
curl http://localhost:3001/products/uuid
```

### Create Product (Admin)
```bash
curl -X POST http://localhost:3001/products \
  -H "Authorization: Bearer <admin-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Product",
    "slug": "test-product",
    "description": "A test product",
    "price": 29.99,
    "stock": 50,
    "categoryId": "uuid"
  }'
```

### Update Product (Admin)
```bash
curl -X PATCH http://localhost:3001/products/uuid \
  -H "Authorization: Bearer <admin-token>" \
  -H "Content-Type: application/json" \
  -d '{"price": 34.99, "stock": 60}'
```

### Delete Product (Admin)
```bash
curl -X DELETE http://localhost:3001/products/uuid \
  -H "Authorization: Bearer <admin-token>"
```

## Testing

Run the comprehensive test script:
```bash
chmod +x /tmp/test-products.sh
/tmp/test-products.sh
```

The test script covers:
- ✅ Public product listing
- ✅ Pagination
- ✅ Search functionality
- ✅ Price filtering
- ✅ Single product retrieval
- ✅ Unauthorized access attempts
- ✅ Admin product creation
- ✅ Admin product updates
- ✅ Role-based authorization
- ✅ Product deletion
- ✅ 404 error handling

## Project Structure

```
apps/api/src/products/
├── dto/
│   ├── create-product.dto.ts    # Create product request validation
│   ├── update-product.dto.ts    # Update product request validation
│   └── query-products.dto.ts    # Query parameters validation
├── products.controller.ts       # HTTP endpoints
├── products.service.ts          # Business logic
└── products.module.ts           # Module configuration
```

## Database Schema

Products are stored with the following structure:

```typescript
model Product {
  id          String   @id @default(uuid())
  name        String
  slug        String   @unique
  description String
  price       Decimal  @db.Decimal(10, 2)
  stock       Int      @default(0)
  categoryId  String
  images      String[] @default([])
  isActive    Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  category   Category
  orderItems OrderItem[]
  cartItems  CartItem[]
  reviews    Review[]
}
```

## Future Enhancements

- [ ] Product image upload to cloud storage (S3/GCS)
- [ ] Bulk product import/export
- [ ] Product variants (sizes, colors)
- [ ] Stock alerts and notifications
- [ ] Product recommendations
- [ ] Advanced search with Elasticsearch
- [ ] Product analytics

## Swagger Documentation

Full API documentation with interactive testing available at:
```
http://localhost:3001/api/docs
```

## Related Documentation

- [Authentication API](AUTH_IMPLEMENTATION.md)
- [Database Schema](../prisma/schema.prisma)
- [Project Roadmap](../../ROADMAP.md)
