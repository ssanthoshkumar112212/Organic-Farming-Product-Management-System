package organicfarming.example.demo.controller;

import organicfarming.example.demo.entity.OrganicProduct;
import organicfarming.example.demo.service.OrganicProductService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/organic-products")
public class OrganicProductController {

    private final OrganicProductService organicProductService;

    public OrganicProductController(OrganicProductService organicProductService) {
        this.organicProductService = organicProductService;
    }

    @PostMapping
    public ResponseEntity<OrganicProduct> createProduct(@Valid @RequestBody OrganicProduct product) {
        OrganicProduct createdProduct = organicProductService.createProduct(product);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdProduct);
    }

    @GetMapping
    public List<OrganicProduct> getAllProducts() {
        return organicProductService.getAllProducts();
    }

    @GetMapping("/{id}")
    public OrganicProduct getProductById(@PathVariable Long id) {
        return organicProductService.getProductById(id);
    }

    @PutMapping("/{id}")
    public OrganicProduct updateProduct(
            @PathVariable Long id,
            @Valid @RequestBody OrganicProduct product) {
        return organicProductService.updateProduct(id, product);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        organicProductService.deleteProduct(id);
        return ResponseEntity.noContent().build();
    }
}
