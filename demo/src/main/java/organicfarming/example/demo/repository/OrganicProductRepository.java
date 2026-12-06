package organicfarming.example.demo.repository;

import organicfarming.example.demo.entity.OrganicProduct;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrganicProductRepository extends JpaRepository<OrganicProduct, Long> {

    boolean existsByProductCode(String productCode);

    boolean existsByProductCodeAndProductIdNot(String productCode, Long productId);
}
