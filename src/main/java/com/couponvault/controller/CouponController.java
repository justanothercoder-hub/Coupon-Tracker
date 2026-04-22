package com.couponvault.controller;

import com.couponvault.model.Coupon;
import com.couponvault.service.CouponService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/coupons")
@CrossOrigin(origins = "*")        
@RequiredArgsConstructor
public class CouponController {

    private final CouponService service;

    @GetMapping
    public List<Coupon> getAll() {
        return service.getAllActive();
    }

    @PostMapping
    public Coupon add(@RequestBody Coupon coupon) {
        return service.addCoupon(coupon);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Coupon> update(@PathVariable Long id, @RequestBody Coupon coupon) {
        return service.updateCoupon(id, coupon)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        return service.deleteCoupon(id)
                ? ResponseEntity.noContent().build()
                : ResponseEntity.notFound().build();
    }

    @PatchMapping("/{id}/use")
    public ResponseEntity<Coupon> markUsed(@PathVariable Long id) {
        return service.markAsUsed(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/suggest")
    public List<Coupon> suggest(@RequestParam String q) {
        return service.suggest(q);
    }
}
