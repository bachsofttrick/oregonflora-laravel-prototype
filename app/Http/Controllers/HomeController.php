<?php

namespace App\Http\Controllers;

use App\Support\HomeContentRepository;
use Inertia\Inertia;
use Inertia\Response;

final class HomeController extends Controller
{
    public function __construct(private readonly HomeContentRepository $homeContent) {}

    public function index(): Response
    {
        return Inertia::render('home', [
            'news' => $this->homeContent->getNews(),
            'event' => $this->homeContent->getEvents(),
        ]);
    }
}
