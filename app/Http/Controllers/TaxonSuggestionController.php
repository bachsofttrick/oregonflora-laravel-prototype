<?php

namespace App\Http\Controllers;

use App\Models\Taxon;
use App\Models\TaxonVernacular;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;

final class TaxonSuggestionController extends Controller
{
    private const MAX_RESULTS = 15;

    public function index(Request $request): JsonResponse
    {
        $query = trim((string) $request->query('q', ''));

        if (mb_strlen($query) < 2) {
            return response()->json([]);
        }

        $prefix = $query.'%';
        $contains = '%'.$query.'%';

        $suggestions = $this->search($prefix)
            ->concat($this->search($contains))
            ->keyBy(static fn (array $suggestion): string => mb_strtolower($suggestion['text']))
            ->values()
            ->take(self::MAX_RESULTS);

        return response()->json($suggestions);
    }

    /**
     * @return Collection<int, array{text: string, taxonId: int, tidaccepted: int, rankId: int}>
     */
    private function search(string $pattern): Collection
    {
        $scientificNames = Taxon::query()
            ->join('taxstatus as status', 'status.tid', '=', 'taxa.tid')
            ->join('fmchklsttaxalink as checklist', 'checklist.tid', '=', 'taxa.tid')
            ->where('status.taxauthid', 1)
            ->where('checklist.clid', 1)
            ->where('taxa.rankID', '>=', 140)
            ->where('taxa.sciname', 'like', $pattern)
            ->distinct()
            ->orderBy('taxa.sciname')
            ->limit(self::MAX_RESULTS)
            ->get([
                'taxa.sciname as text',
                'taxa.tid as taxonId',
                'status.tidaccepted',
                'taxa.rankID as rankId',
            ]);

        $commonNames = TaxonVernacular::query()
            ->join('taxa', 'taxa.tid', '=', 'taxavernaculars.TID')
            ->join('taxstatus as status', 'status.tid', '=', 'taxa.tid')
            ->join('fmchklsttaxalink as checklist', 'checklist.tid', '=', 'taxa.tid')
            ->where('status.taxauthid', 1)
            ->where('checklist.clid', 1)
            ->where('taxa.rankID', '>=', 140)
            ->where('taxavernaculars.VernacularName', 'like', $pattern)
            ->distinct()
            ->orderBy('taxavernaculars.VernacularName')
            ->limit(self::MAX_RESULTS)
            ->get([
                'taxavernaculars.VernacularName as text',
                'taxa.tid as taxonId',
                'status.tidaccepted',
                'taxa.rankID as rankId',
            ]);

        return $scientificNames->concat($commonNames)
            ->map(static fn ($row): array => [
                'text' => (string) $row->text,
                'taxonId' => (int) $row->taxonId,
                'tidaccepted' => (int) $row->tidaccepted,
                'rankId' => (int) $row->rankId,
            ]);
    }
}
