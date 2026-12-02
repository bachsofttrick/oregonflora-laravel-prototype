export interface Vernacular {
    basename: string;
    names: string[];
}

export interface Family {
    family: string;
    tid: number | null;
}

export interface TaxonDescription {
    caption: string;
    profile: number;
    source: string;
    url: string | null;
    desc: string[];
}

export interface TaxonImage {
    imgid: number;
    thumbnailurl: string | null;
    url: string;
    photographer: string;
    copyright: string;
    media_rights: string | null;
    collection_rights: string | null;
    rightsholder: string | null;
    notes: string | null;
    occid: number | null;
    year: number | null;
    month: number | null;
    day: number | null;
    country: string | null;
    stateprovince: string | null;
    county: string | null;
    locality: string | null;
    recordedby: string | null;
    basisofrecord: string;
    collectionname: string | null;
    publicDomain: boolean;
    copyrightHolder: string;
    licenseUrl: string;
    licenseLabel: string;
    rights: string;
    fulldate: string;
}

export type ImageBasis =
    | 'HumanObservation'
    | 'PreservedSpecimen'
    | 'LivingSpecimen';

export type ImagesBasis = Record<ImageBasis, TaxonImage[]>;

export interface TaxonLink {
    url: string;
    title: string;
}

export interface Synonym {
    sciname: string;
    author: string;
    tid: number;
    nomenclaturalStatus: string | null;
    notes: string | null;
}

export interface MinimalTaxon {
    tid: number;
    sciname: string;
    author: string;
    parentTid: number | null;
    rankId: number;
    vernacular: Vernacular;
    imagesBasis: ImagesBasis;
}

export interface TaxonProfile {
    tid: number;
    sciname: string;
    author: string;
    parentTid: number | null;
    rankId: number;
    vernacular: Vernacular;
    family: Family | null;
    origin: string | null;
    descriptions: TaxonDescription[];
    imagesBasis: ImagesBasis;
    taxalinks: TaxonLink[];
    synonyms: Synonym[];
    acceptedSynonyms: MinimalTaxon[];
    gardenId: number;
    rarePlantFactSheet: string;
    specialChecklists: number[];
    characteristics: Record<string, unknown>;
    spp: MinimalTaxon[];
}
