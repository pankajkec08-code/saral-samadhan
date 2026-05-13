export interface BusinessPartnerRequest {
    businessPartnerType: number | null;
    pANNumber: string;
    pANName: string;
    RegistrationNumber: string;
    TANNumber: string;
    bpName: string;
    companyType: number | null;
    dealsWith: number | null;
    serviceType: number | null;

    identityRows: [
        {
            idType?: number | null;
            identityNumber?: string;
        }
    ] | [];

    documentValidityRows: [
        {
            documentType: number | null;
            validFrom: string;
            validTo: string;
        }
    ] | [];

    bankDetailsRows: [
        {
            bankName: number | null;
            accountHolderName: string;
            accountNumber: string;
            ifscCode: string;
        }
    ] | [];

    creditDays: number | null;
    status: number | null;
    closeDate: string;
}