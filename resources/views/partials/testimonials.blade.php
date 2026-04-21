<section id="testimonials" class="testimonials">
    <div class="container">
        <h2>Apa Kata Klien?</h2>
        <div class="testimonials-grid">
            @foreach($testimonials as $testimonial)
            <div class="testimonial-card">
                <div class="testimonial-rating">
                    @for($i = 1; $i <= 5; $i++)
                        @if($i <= $testimonial->rating)
                            <span class="star star-filled">★</span>
                        @else
                            <span class="star star-empty">☆</span>
                        @endif
                    @endfor
                </div>
                <p class="testimonial-text">"{{ $testimonial->text }}"</p>
                <div class="testimonial-author">
                    <strong>{{ $testimonial->name }}</strong>
                    <span>{{ $testimonial->position }}</span>
                </div>
            </div>
            @endforeach
        </div>
    </div>
</section>