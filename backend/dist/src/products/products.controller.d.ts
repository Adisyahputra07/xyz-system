import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    create(createProductDto: CreateProductDto): Promise<{
        brand: string;
        type: string;
        stock: number;
        price: number;
        description: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }>;
    findAll(search?: string): Promise<{
        brand: string;
        type: string;
        stock: number;
        price: number;
        description: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }[]>;
    findOne(id: number): Promise<{
        brand: string;
        type: string;
        stock: number;
        price: number;
        description: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }>;
    update(id: number, updateProductDto: UpdateProductDto): Promise<{
        brand: string;
        type: string;
        stock: number;
        price: number;
        description: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }>;
    remove(id: number): Promise<{
        brand: string;
        type: string;
        stock: number;
        price: number;
        description: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }>;
}
