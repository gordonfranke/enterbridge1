type ProductsResponse = {
  "pageNumber": number
  "pageSize": number
  "totalCount": number
  "totalPages": number
  "hasPreviousPage": boolean
  "hasNextPage": boolean
  "items": Product[]
}

type Product = {
    "id": number
    "name": string
    "description": string
    "sku": string
    "category": string
}