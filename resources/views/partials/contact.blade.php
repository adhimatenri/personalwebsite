<section id="contact" class="contact">
    <div class="container">
        <h2>Hubungi Saya</h2>
        <div class="contact-content">
            <!-- Kiri: Informasi Kontak -->
            <div class="contact-info">
                <h3>Mari Berkolaborasi!</h3>
                <p>Saya terbuka untuk proyek freelance, kolaborasi design, atau diskusi seputar teknologi dan kreativitas.</p>
                <div class="contact-details">
                    <div class="contact-item">
                        <span class="contact-icon"><i class="fas fa-envelope"></i></span>
                        <div>
                            <strong>Email</strong>
                            <a href="mailto:adhimatenri09@gmail.com">adhimatenri09@gmail.com</a>
                        </div>
                    </div>
                    <div class="contact-item">
                        <span class="contact-icon"><i class="fab fa-whatsapp"></i></span>
                        <div>
                            <strong>WhatsApp</strong>
                            <a href="https://wa.me/628990812499">+62 899-0812-499</a>
                        </div>
                    </div>
                    <div class="contact-item">
                        <span class="contact-icon"><i class="fab fa-linkedin"></i></span>
                        <div>
                            <strong>LinkedIn</strong>
                            <a href="https://linkedin.com/in/adhima-tenripoliwati-942081189" target="_blank" rel="noopener">linkedin.com/in/adhima-tenripoliwati</a>
                        </div>
                    </div>
                    <div class="contact-item">
                        <span class="contact-icon"><i class="fab fa-github"></i></span>
                        <div>
                            <strong>GitHub</strong>
                            <a href="https://github.com/adhimatenri" target="_blank" rel="noopener">github.com/adhimatenri</a>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Kanan: Form Kontak -->
            <form class="contact-form" action="#" method="POST" id="contactForm">
                @csrf
                <div class="form-group">
                    <input type="text" name="name" id="name" placeholder="Nama lengkap" required aria-label="Nama lengkap">
                </div>
                <div class="form-group">
                    <input type="email" name="email" id="email" placeholder="Alamat email" required aria-label="Email">
                </div>
                <div class="form-group">
                    <select name="service" id="service" required aria-label="Jenis layanan">
                        <option value="" disabled selected>Pilih layanan yang dibutuhkan</option>
                        <option value="web">Web Development</option>
                        <option value="design">UI/UX Design</option>
                        <option value="photo">Photo Editing</option>
                        <option value="video">Video Editing</option>
                        <option value="other">Lainnya</option>
                    </select>
                </div>
                <div class="form-group">
                    <textarea name="message" id="message" rows="5" placeholder="Tulis pesan Anda di sini..." required aria-label="Pesan"></textarea>
                </div>
                <button type="submit" class="btn btn-primary btn-submit">Kirim Pesan</button>
                <p class="form-note">* Saya akan merespon dalam 1x24 jam</p>
            </form>
        </div>
    </div>
</section>