package com.couponvault.service;

import com.couponvault.model.Coupon;
import com.couponvault.repository.CouponRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CouponService {

    private final CouponRepository repository;

    public List<Coupon> getAllActive() {
        return repository.findByIsUsedFalse();
    }

    public Coupon addCoupon(Coupon coupon) {
        coupon.setCreatedAt(LocalDateTime.now());
        coupon.setUsed(false);
        return repository.save(coupon);
    }

    public Optional<Coupon> updateCoupon(Long id, Coupon updated) {
        return repository.findById(id).map(existing -> {
            existing.setTitle(updated.getTitle());
            existing.setBrand(updated.getBrand());
            existing.setCategory(updated.getCategory());
            existing.setCouponCode(updated.getCouponCode());
            existing.setDiscountType(updated.getDiscountType());
            existing.setDiscountValue(updated.getDiscountValue());
            existing.setMinimumOrder(updated.getMinimumOrder());
            existing.setExpiryDate(updated.getExpiryDate());
            existing.setNotes(updated.getNotes());
            return repository.save(existing);
        });
    }

    public boolean deleteCoupon(Long id) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
            return true;
        }
        return false;
    }

    public Optional<Coupon> markAsUsed(Long id) {
        return repository.findById(id).map(coupon -> {
            coupon.setUsed(true);
            return repository.save(coupon);
        });
    }

    public List<Coupon> suggest(String keyword) {
        List<Coupon> matches = repository.searchByKeyword(keyword);
        LocalDate today = LocalDate.now();
        return matches.stream()
                .filter(c -> c.getExpiryDate() == null || !c.getExpiryDate().isBefore(today))
                .sorted(Comparator.comparing(Coupon::getExpiryDate,
                        Comparator.nullsLast(Comparator.naturalOrder())))
                .toList();
    }
}
