/*
1- How to send an email (sign up saraha send OTP to email)
    - User submits email to request OTP
    - Generate OTP
        Use cryptographically secure random (not Math.random()).
        Prefer 6 digits (or 8 if you can handle UX).
        Store only a hash of the OTP (like passwords), not the OTP itself.
    - Save OTP record
        TTL: 5–10 minutes
        Limit attempts: 5 tries, then lock that OTP.
    - Send the email
    - Verify endpoint
        User posts email + otp
        We hash the submitted otp and compare to stored hash.
        On success: mark email verified and delete OTP record.
2- Asymmetric encryption
    It is a type of encryption that uses two different keys: a public key and a private key. 
    The public key is used to encrypt the data, while the private key is used to decrypt it.
    The public key can be shared with anyone, while the private key must be kept secret. 
    This method is more secure than symmetric encryption because the private key is never shared.
    Also, it allows for digital signatures, which can verify the authenticity of a message.
    And it is widely used in secure communication protocols like SSL/TLS for secure web browsing, and in email encryption.


*/