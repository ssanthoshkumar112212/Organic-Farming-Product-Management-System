package organicfarming.example.demo.service.impl;

import organicfarming.example.demo.entity.OrganicProduct;
import organicfarming.example.demo.repository.OrganicProductRepository;
import organicfarming.example.demo.service.OrganicProductService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional
public class OrganicProductServiceImpl implements OrganicProductService {

    private final OrganicProductRepository organicProductRepository;

    public OrganicProductServiceImpl(OrganicProductRepository organicProductRepository) {
        this.organicProductRepository = organicProductRepository;
    }

    @Override
    public OrganicProduct createProduct(OrganicProduct product) {
        if (organicProductRepository.existsByProductCode(product.getProductCode())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "A product with code '" + product.getProductCode() + "' already exists"
            );
        }

        product.setProductId(null);
        return organicProductRepository.save(product);
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrganicProduct> getAllProducts() {
        return organicProductRepository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public OrganicProduct getProductById(Long productId) {
        return findProductById(productId);
    }

    @Override
    public OrganicProduct updateProduct(Long productId, OrganicProduct submittedProduct) {
        OrganicProduct existingProduct = findProductById(productId);

        if (organicProductRepository.existsByProductCodeAndProductIdNot(
                submittedProduct.getProductCode(), productId)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "A product with code '" + submittedProduct.getProductCode() + "' already exists"
            );
        }

        existingProduct.setProductName(submittedProduct.getProductName());
        existingProduct.setProductCategory(submittedProduct.getProductCategory());
        existingProduct.setFarmingMethod(submittedProduct.getFarmingMethod());
        existingProduct.setProductCode(submittedProduct.getProductCode());
        existingProduct.setPricePerKg(submittedProduct.getPricePerKg());
        existingProduct.setAvailableQuantity(submittedProduct.getAvailableQuantity());
        existingProduct.setHarvestDate(submittedProduct.getHarvestDate());
        existingProduct.setIsAvailable(submittedProduct.getIsAvailable());

        return organicProductRepository.save(existingProduct);
    }

    @Override
    public void deleteProduct(Long productId) {
        OrganicProduct product = findProductById(productId);
        organicProductRepository.delete(product);
    }

    private OrganicProduct findProductById(Long productId) {
        return organicProductRepository.findById(productId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Organic product not found with ID " + productId
                ));
    }
}
