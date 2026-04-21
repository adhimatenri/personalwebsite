@extends('layouts.app')

@section('content')
    @include('partials.hero')
    @include('partials.about')
    @include('partials.portofolio', ['items' => $portofolioItems])
    @include('partials.testimonials', ['testimonials' => $testimonials])
    @include('partials.contact')
@endsection