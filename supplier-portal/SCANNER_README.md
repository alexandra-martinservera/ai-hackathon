# GTIN Scanner Feature

This branch implements GTIN/barcode scanning with Dabas API integration.

## Features

- **Camera-based barcode scanning** using html5-qrcode
- **Dabas API integration** to fetch product information
- **Product display** with details from Dabas
- **Support for multiple formats**: EAN-13, EAN-8, UPC-A, UPC-E, Code 128, QR codes

## Components

- `ProductScanner` - Main scanner UI with state management
- `BarcodeScanner` - Camera interface and barcode detection
- `ProductCard` - Display product information from Dabas
- `dabasApi.ts` - Service for fetching product data

## Usage

1. Click "Start Scanning"
2. Point camera at product barcode
3. Product information fetched from Dabas will be displayed
4. Click "Scan Another Product" to continue

## Camera Permissions

The app requires camera access. Make sure to allow camera permissions when prompted.

## Dabas API

Currently configured to use Dabas public API endpoint. For production use, add authentication:

```typescript
// In src/services/dabasApi.ts
headers: {
  'Authorization': 'Bearer YOUR_API_KEY'
}
```

## Development

```bash
npm run dev
```

Open http://localhost:5175 and test the scanner functionality.
