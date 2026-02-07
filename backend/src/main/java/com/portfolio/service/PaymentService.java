package com.portfolio.service;

import com.portfolio.model.Payment;
import com.portfolio.model.User;
import com.portfolio.repository.PaymentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PaymentService {
    private final PaymentRepository paymentRepository;

    public PaymentService(PaymentRepository paymentRepository) {
        this.paymentRepository = paymentRepository;
    }

    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    public List<Payment> getPaymentsForUser(User user) {
        return paymentRepository.findAllByUser(user);
    }

    public Payment createPayment(Payment payment) {
        return paymentRepository.save(payment);
    }
}
