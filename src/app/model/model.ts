type ProductsResponse = {
  "pageNumber": number
  "pageSize": number
  "totalCount": number
  "totalPages": number
  "hasPreviousPage": boolean
  "hasNextPage": boolean
  "items": ProductDetails[]
}

type ProductDetails = {
    "id": number
    "name": string
    "description": string
    "sku": string
    "category": string
}

type PricesResponse = {
  "pageNumber": number
  "pageSize": number
  "totalCount": number
  "totalPages": number
  "hasPreviousPage": boolean
  "hasNextPage": boolean
  "items": Price[]
}

type Price = {
      "id": number
      "amount": number
      "dateTime": Date
      "quantity": number
      "unitOfMeasure": string
      "productId": number
      "product": ProductDetails
}

type CartEntry = {
    product : ProductDetails
    price : Price
    quantity : number
}

type Cart = {
    cartEntries : Cart[]
}