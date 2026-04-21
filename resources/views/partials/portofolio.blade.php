<section id="portofolio" class="portofolio">
    <div class="container">
        <h2>Portofolio Karya</h2>
        <p class="section-subtitle">Beberapa proyek yang telah saya kerjakan</p>
        
        <div class="portofolio-grid">
            @foreach($items as $item)
            <article class="portofolio-card">
                <div class="portofolio-image">
                    <img src="{{ $item->image }}" alt="{{ $item->title }} - {{ $item->category }}" width="400" height="300" loading="lazy">
                    <span class="portofolio-category">{{ $item->category }}</span>
                </div>
                <div class="portofolio-info">
                    <h3>{{ $item->title }}</h3>
                    <p>{{ $item->description }}</p>
                    <a href="#contact" class="portofolio-link">Detail Proyek →</a>
                </div>
            </article>
            @endforeach
        </div>
    </div>
</section>