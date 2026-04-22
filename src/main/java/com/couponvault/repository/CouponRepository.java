package com.couponvault.repository;

import com.couponvault.model.Coupon;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface CouponRepository extends JpaRepository<Coupon, Long> {

    List<Coupon> findByIsUsedFalse();

    @Query("SELECT c FROM Coupon c WHERE c.isUsed = false AND " +
           "(LOWER(c.brand) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(c.category) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    List<Coupon> searchByKeyword(@Param("keyword") String keyword);
}
