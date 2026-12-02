<?php

namespace App\Http\Controllers;

use App\Models\Taxon;
use App\Support\TaxonProfileRepository;
use Inertia\Inertia;
use Inertia\Response;

class TaxonController extends Controller
{
    public function __construct(private readonly TaxonProfileRepository $repository) {}

    public function show(Taxon $taxon): Response
    {
        return Inertia::render('taxa/show', $this->repository->profile($taxon));
    }
}
