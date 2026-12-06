package organicfarming.example.demo.service;

import organicfarming.example.demo.entity.OrganicProduct;

import java.util.List;

public interface OrganicProductService {

    OrganicProduct createProduct(OrganicProduct product);

    List<OrganicProduct> getAllProducts();

    OrganicProduct getProductById(Long productId);

    OrganicProduct updateProduct(Long productId, OrganicProduct product);

    void deleteProduct(Long productId);
}
