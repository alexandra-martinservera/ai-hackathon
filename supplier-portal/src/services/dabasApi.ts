import type { DabasProduct } from '../types/product';

const DABAS_API_BASE = 'https://api.dabas.com/DABASService/V2/article';
const USE_MOCK_DATA = true; // Set to false when you have API credentials

// Mock product database for demo purposes
const MOCK_PRODUCTS: Record<string, DabasProduct> = {
    '7321572867574': {
        gtin: '7321572867574',
        name: 'Martinkaffe Espresso Hela bönor RFA',
        description: 'Kraftfull espresso med jordig och kryddig smak med toner av choklad. Passar perfekt till kaffemaskiner med kvarn. Innehåller en blandning av 70% Arabica (varav 30% Rainforest Alliance-certifierat) och 30% Robusta, mörkrost.',
        brand: 'Martin Olsson',
        manufacturer: 'Martin & Servera AB',
        imageUrl: 'https://dabas.blob.core.windows.net/media/martin-servera/286757_01.jpg',
        category: '10460',
        netContent: '500g',
    },
    '07321572867574': {
        gtin: '07321572867574',
        name: 'Martinkaffe Espresso Hela bönor RFA',
        description: 'Kraftfull espresso med jordig och kryddig smak med toner av choklad. Passar perfekt till kaffemaskiner med kvarn. Innehåller en blandning av 70% Arabica (varav 30% Rainforest Alliance-certifierat) och 30% Robusta, mörkrost.',
        brand: 'Martin Olsson',
        manufacturer: 'Martin & Servera AB',
        imageUrl: 'https://dabas.blob.core.windows.net/media/martin-servera/286757_01.jpg',
        category: '10460',
        netContent: '500g',
    },
    '7310350117314': {
        gtin: '7310350117314',
        name: 'Kalles Kaviar Original',
        description: 'Original smörgåskaviar från Abba. En svensk klassiker sedan 1954.',
        brand: 'Kalles',
        manufacturer: 'Orkla Foods Sverige AB',
        imageUrl: 'https://via.placeholder.com/300x300/0066CC/FFFFFF?text=Kalles',
        category: 'Konserver & Sylt',
        netContent: '300g',
    },
    // Add more demo products here
};

// Mock product data for demo purposes
function getMockProduct(gtin: string): DabasProduct {
    // Check if we have a specific product for this GTIN
    if (MOCK_PRODUCTS[gtin]) {
        return MOCK_PRODUCTS[gtin];
    }

    // Fallback to generic demo product
    return {
        gtin: gtin,
        name: `Demo Product ${gtin.slice(-4)}`,
        description: 'This is mock data for demo purposes. Add this GTIN to MOCK_PRODUCTS in dabasApi.ts for a custom demo product.',
        brand: 'Demo Brand',
        manufacturer: 'Demo Manufacturer AB',
        imageUrl: 'https://via.placeholder.com/300x300?text=Product+Image',
        category: 'Food & Beverage',
        netContent: '500g',
    };
}

export async function fetchProductByGTIN(gtin: string): Promise<DabasProduct> {
    console.log('Fetching product for GTIN:', gtin);

    // Use mock data if API credentials not configured
    if (USE_MOCK_DATA) {
        console.log('Using mock data (set USE_MOCK_DATA = false to use real API)');
        await new Promise(resolve => setTimeout(resolve, 300)); // Simulate API delay
        return getMockProduct(gtin);
    }

    try {
        const url = `${DABAS_API_BASE}/gtin/${gtin}/JSON`;
        console.log('API URL:', url);

        // TODO: Replace with your actual Dabas API credentials
        const apiKey = import.meta.env.VITE_DABAS_API_KEY || 'YOUR_API_KEY_HERE';

        // Add timeout to prevent hanging
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

        const response = await fetch(url, {
            method: 'GET',
            signal: controller.signal,
            headers: {
                'Accept': 'application/json',
                'Authorization': `Bearer ${apiKey}`,
                // Or use Basic auth if needed:
                // 'Authorization': `Basic ${btoa('username:password')}`,
            },
        });

        clearTimeout(timeoutId);

        console.log('Response status:', response.status);
        console.log('Response ok:', response.ok);

        if (!response.ok) {
            const errorText = await response.text();
            console.error('API error response:', errorText);
            throw new Error(`Failed to fetch product: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        console.log('API response data:', data);

        // Map Dabas response to our product interface
        const product: DabasProduct = {
            gtin: gtin,
            name: data.ProductName || data.ArticleName || data.Name || 'Unknown Product',
            description: data.Description || data.ProductDescription,
            brand: data.Brand || data.BrandName,
            manufacturer: data.Manufacturer || data.SupplierName,
            imageUrl: data.ImageUrl || data.Image,
            category: data.Category,
            netContent: data.NetContent,
        };

        console.log('Mapped product:', product);
        return product;
    } catch (error) {
        console.error('Error fetching product from Dabas:', error);
        throw error;
    }
}
