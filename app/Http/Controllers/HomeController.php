<?php

namespace App\Http\Controllers;

class HomeController extends Controller
{
    public function index()
    {
        // Data Portofolio
        $portofolioItems = [
            (object) [
                'title' => 'E-Commerce Mobile App',
                'category' => 'UI/UX Design',
                'description' => 'Desain aplikasi e-commerce modern dengan fokus pada user experience yang intuitif dan mudah digunakan.',
                'image' => asset('images/portfolio-1.jpg'),
                'slug' => 'ecommerce-mobile-app'
            ],
            (object) [
                'title' => 'Company Profile Video',
                'category' => 'Video Editing',
                'description' => 'Editing video company profile dengan motion graphics dan color grading profesional.',
                'image' => asset('images/portfolio-2.jpg'),
                'slug' => 'company-profile-video'
            ],
            (object) [
                'title' => 'Wedding Photography',
                'category' => 'Photo Editing',
                'description' => 'Retouching dan color grading foto wedding dengan hasil natural dan cinematic.',
                'image' => asset('images/portfolio-3.jpg'),
                'slug' => 'wedding-photography'
            ],
            (object) [
                'title' => 'Task Management System',
                'category' => 'Web Development',
                'description' => 'Aplikasi web manajemen tugas real-time dengan Laravel dan React JS.',
                'image' => asset('images/portfolio-4.jpg'),
                'slug' => 'task-management-system'
            ]
        ];

        // Data Testimonials
        $testimonials = [
            (object) [
                'name' => 'Sarah Dewi',
                'position' => 'CEO, Kreativa Studio',
                'text' => 'Hasil kerja sangat profesional! Website yang dibuat modern dan cepat. Skill editing videonya juga luar biasa. Highly recommended!',
                'rating' => 5
            ],
            (object) [
                'name' => 'Budi Santoso',
                'position' => 'Owner, Santoso Corp',
                'text' => 'Desain UI/UX-nya sangat menarik dan user-friendly. Proses pengerjaan tepat waktu. Akan kembali lagi untuk proyek berikutnya.',
                'rating' => 5
            ],
            (object) [
                'name' => 'Citra Ayu Ananda',
                'position' => 'Content Creator',
                'text' => 'Editing foto dan videonya bagus banget! Hasilnya aesthetic dan sesuai dengan yang saya mau. Terima kasih banyak!',
                'rating' => 4
            ]
        ];

        return view('home', compact('portofolioItems', 'testimonials'));
    }
}