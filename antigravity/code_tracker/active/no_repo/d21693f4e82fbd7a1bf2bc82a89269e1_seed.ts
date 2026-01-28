¿§// Seed data migrated from Google Sheet
import { Company, Contact, Deal, Activity, Event, Partnership, DealStage, Owner, Industry } from './types';
import { companiesStore, contactsStore, dealsStore, activitiesStore, eventsStore, partnershipsStore, hasData } from './store';

// Companies from Target Companies sheet
const companiesData: Omit<Company, 'id' | 'created_at' | 'updated_at'>[] = [
    { name: 'VF CORPORATION', industry: 'Fashion', hq_location: 'Colorado', company_size: '500+', website: null, linkedin_url: null, notes: 'shoes' },
    { name: 'POMPEI', industry: 'Fashion', hq_location: null, company_size: null, website: null, linkedin_url: null, notes: 'shoes' },
    { name: 'CAMPER', industry: 'Fashion', hq_location: 'Mallorca', company_size: '500+', website: null, linkedin_url: null, notes: 'shoes' },
    { name: 'CROCS', industry: 'Fashion', hq_location: 'Suissa', company_size: '500+', website: null, linkedin_url: null, notes: 'shoes' },
    { name: 'GO POP-UP', industry: 'Retail', hq_location: 'Mallorca', company_size: null, website: null, linkedin_url: null, notes: null },
    { name: 'HEY DUDE', industry: 'Fashion', hq_location: 'Madrid', company_size: null, website: null, linkedin_url: null, notes: 'Shoes' },
    { name: 'GLOVO', industry: 'Tech', hq_location: 'Barcelona', company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'ABERTIS', industry: 'Other', hq_location: 'Barcelona', company_size: '500+', website: null, linkedin_url: null, notes: 'infrastructure' },
    { name: 'BLUE BANANA', industry: 'Retail', hq_location: 'Madrid', company_size: null, website: null, linkedin_url: null, notes: 'fashion retail' },
    { name: 'EL GANSO', industry: 'Retail', hq_location: null, company_size: null, website: null, linkedin_url: null, notes: 'fashion retail' },
    { name: 'VEJA', industry: 'Fashion', hq_location: 'Paris', company_size: null, website: null, linkedin_url: null, notes: 'shoes' },
    { name: 'ON', industry: 'Fashion', hq_location: 'Suissa', company_size: '500+', website: null, linkedin_url: null, notes: 'Shoes' },
    { name: 'MALT', industry: 'Services', hq_location: 'Paris', company_size: null, website: null, linkedin_url: null, notes: 'Likes in person stuff. Claudia profe de deporte' },
    { name: 'VOLKSWAGEN GENERAL SERVICES', industry: 'Services', hq_location: 'Barcelona', company_size: '500+', website: null, linkedin_url: null, notes: 'Grupo Seat' },
    { name: 'EDENRED', industry: 'Services', hq_location: 'Paris', company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'THE FORK', industry: 'Hospitality', hq_location: 'Paris', company_size: null, website: null, linkedin_url: null, notes: null },
    { name: 'AMADEUS', industry: 'Hospitality', hq_location: 'Madrid', company_size: '500+', website: null, linkedin_url: null, notes: 'Communicate to Rosa that we are doing this workshop' },
    { name: 'ATENTO', industry: 'Services', hq_location: 'Madrid', company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'DELONGHI', industry: 'Retail', hq_location: 'Barcelona', company_size: null, website: null, linkedin_url: null, notes: null },
    { name: 'NUDE PROJECT', industry: 'Retail', hq_location: 'Barcelona', company_size: null, website: null, linkedin_url: null, notes: null },
    { name: 'AMENITIZ', industry: 'Hospitality', hq_location: 'Barcelona', company_size: null, website: null, linkedin_url: null, notes: null },
    { name: 'RICOH', industry: 'Services', hq_location: 'Barcelona', company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'TOUS', industry: 'Retail', hq_location: null, company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'ACCIO', industry: 'Gov', hq_location: null, company_size: null, website: null, linkedin_url: null, notes: null },
    { name: 'VISA', industry: 'Finance', hq_location: null, company_size: '500+', website: null, linkedin_url: null, notes: 'Bank & Finance' },
    { name: 'BON AREA', industry: 'Retail', hq_location: null, company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'CELLNEX', industry: 'Tech', hq_location: null, company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'VEOLIA', industry: 'Energy', hq_location: 'Barcelona', company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'REPSOL', industry: 'Energy', hq_location: null, company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'IBERDROLA', industry: 'Energy', hq_location: 'Madrid', company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'ALSTOM', industry: 'Transport', hq_location: 'Barcelona', company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'WARNER BROS', industry: 'Other', hq_location: 'LATAM', company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'NOVARTIS', industry: 'Healthcare', hq_location: null, company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'CEGID', industry: 'Services', hq_location: 'Madrid', company_size: null, website: null, linkedin_url: null, notes: null },
    { name: 'DANONE', industry: 'Food', hq_location: null, company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'MEDIAPRO', industry: 'Other', hq_location: 'Barcelona', company_size: '500+', website: null, linkedin_url: null, notes: 'Communication' },
    { name: 'BANC SABADELL', industry: 'Finance', hq_location: 'Barcelona', company_size: '500+', website: null, linkedin_url: null, notes: 'Banking & Finance' },
    { name: 'ALAN', industry: 'Tech', hq_location: 'Barcelona', company_size: null, website: null, linkedin_url: null, notes: 'Insurance / Tech' },
    { name: 'PAYFIT', industry: 'Finance', hq_location: 'Barcelona', company_size: null, website: null, linkedin_url: null, notes: 'Banking & Finance' },
    { name: 'BLABLACAR', industry: 'Transport', hq_location: null, company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'OUIGO', industry: 'Transport', hq_location: null, company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'PAPERNEST', industry: 'Tech', hq_location: null, company_size: null, website: null, linkedin_url: null, notes: null },
    { name: 'ATMELLER ORIGEN', industry: 'Retail', hq_location: null, company_size: null, website: null, linkedin_url: null, notes: null },
    { name: 'VERITAS', industry: 'Food', hq_location: 'Barcelona', company_size: null, website: null, linkedin_url: null, notes: 'Food Retail' },
    { name: 'GRUPO TRAGALUZ', industry: 'Hospitality', hq_location: 'Barcelona', company_size: null, website: null, linkedin_url: null, notes: 'Restauraci√≥' },
    { name: 'LAGAAM', industry: 'Fashion', hq_location: null, company_size: null, website: null, linkedin_url: null, notes: null },
    { name: 'BEHOMM', industry: 'Other', hq_location: 'Barcelona', company_size: null, website: null, linkedin_url: null, notes: 'Luxury real state' },
    { name: 'DAMM', industry: 'Food', hq_location: 'Barcelona', company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'ADEVINTA', industry: 'Tech', hq_location: 'Barcelona', company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'ESADE', industry: 'Education', hq_location: 'Barcelona', company_size: null, website: null, linkedin_url: null, notes: 'Ed' },
    { name: 'LA CAIXA', industry: 'Finance', hq_location: null, company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'EXOTICCA', industry: 'Tech', hq_location: 'Barcelona', company_size: null, website: null, linkedin_url: null, notes: 'Ronda inversiones' },
    { name: 'VUELING', industry: 'Transport', hq_location: 'Barcelona', company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'MGS SEGUROS', industry: 'Finance', hq_location: null, company_size: null, website: null, linkedin_url: null, notes: null },
    { name: 'SIEGFRIED', industry: 'Healthcare', hq_location: 'Barcelona', company_size: null, website: null, linkedin_url: null, notes: 'Pharma' },
    { name: 'VENTEPRIVEE/PRIVALIA', industry: 'Tech', hq_location: null, company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'FORBES', industry: 'Other', hq_location: null, company_size: null, website: null, linkedin_url: null, notes: null },
    { name: 'ORANGE ESPANYA', industry: 'Tech', hq_location: null, company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'MEDIOLANUM', industry: 'Finance', hq_location: null, company_size: '500+', website: null, linkedin_url: null, notes: null },
    { name: 'BOL', industry: 'Other', hq_location: null, company_size: null, website: null, linkedin_url: null, notes: 'Enviada presentaci√≥n' },
    { name: 'CAPITALISMO CONSCIENTE', industry: 'Other', hq_location: null, company_size: null, website: null, linkedin_url: null, notes: 'Desayuno ofrecimiento' },
    { name: 'MOROCCAN OIL', industry: 'Other', hq_location: null, company_size: null, website: null, linkedin_url: null, notes: 'contactar a su hermano' },
    { name: 'COMERTIA', industry: 'Retail', hq_location: null, company_size: null, website: null, linkedin_url: null, notes: null },
    { name: 'BULLI LABS', industry: 'Hospitality', hq_location: null, company_size: null, website: null, linkedin_url: null, notes: 'sopar 4 febrer' },
    { name: 'FROM -- TO', industry: 'Other', hq_location: null, company_size: null, website: null, linkedin_url: null, notes: null },
];

// Events from Database events & communities and Networking calendar
const eventsData: Omit<Event, 'id'>[] = [
    { event_name: 'HR Summit', event_type: 'Conference', location: 'Barcelona', date_start: '2026-03-15', date_end: '2026-03-15', link: null, is_international: false, notes: null, leads_generated: 0 },
    { event_name: 'HR Lovers', event_type: 'Networking', location: 'Barcelona', date_start: null, date_end: null, link: null, is_international: false, notes: null, leads_generated: 0 },
    { event_name: 'Capitalismo Consciente', event_type: 'Conference', location: 'Barcelona', date_start: null, date_end: null, link: null, is_international: false, notes: null, leads_generated: 0 },
    { event_name: 'Women in Fabric', event_type: 'Conference', location: null, date_start: null, date_end: null, link: 'https://sessionize.com/women-in-fabric/', is_international: false, notes: null, leads_generated: 0 },
    { event_name: 'Attico Bogatell', event_type: 'Venue', location: 'Barcelona', date_start: null, date_end: null, link: null, is_international: false, notes: null, leads_generated: 0 },
    { event_name: 'Canal CEO', event_type: 'Media', location: null, date_start: null, date_end: null, link: null, is_international: false, notes: null, leads_generated: 0 },
    { event_name: 'Sant Cugat Empresarial', event_type: 'Networking', location: 'Sant Cugat', date_start: null, date_end: null, link: null, is_international: false, notes: null, leads_generated: 0 },
    { event_name: 'No Bullshit', event_type: 'Conference', location: null, date_start: null, date_end: null, link: null, is_international: false, notes: null, leads_generated: 0 },
    { event_name: 'B Good Day', event_type: 'Conference', location: null, date_start: null, date_end: null, link: 'https://www.bcorpspain.es/bgoodday', is_international: false, notes: null, leads_generated: 0 },
    { event_name: '4YFN', event_type: 'Conference', location: 'Barcelona', date_start: '2026-03-03', date_end: '2026-03-05', link: null, is_international: true, notes: null, leads_generated: 0 },
    { event_name: 'OEB Global', event_type: 'Conference', location: 'Berlin', date_start: '2026-12-03', date_end: '2026-12-05', link: null, is_international: true, notes: null, leads_generated: 0 },
    { event_name: 'HR CoreLAB Summit', event_type: 'Conference', location: 'Barcelona', date_start: '2026-03-11', date_end: '2026-03-12', link: null, is_international: true, notes: null, leads_generated: 0 },
    { event_name: 'Learning Technologies', event_type: 'Conference', location: 'London', date_start: '2026-04-29', date_end: '2026-04-30', link: null, is_international: true, notes: null, leads_generated: 0 },
    { event_name: 'Unleash', event_type: 'Conference', location: 'Paris', date_start: '2026-10-01', date_end: '2026-10-02', link: null, is_international: true, notes: null, leads_generated: 0 },
    { event_name: 'World Beautiful Business Forum', event_type: 'Conference', location: 'Athens', date_start: '2026-05-07', date_end: '2026-05-08', link: null, is_international: true, notes: null, leads_generated: 0 },
    { event_name: 'L&D Shakers', event_type: 'Networking', location: 'Barcelona', date_start: '2026-01-21', date_end: '2026-01-21', link: null, is_international: false, notes: 'MM attending', leads_generated: 0 },
    { event_name: 'Evento EDtech', event_type: 'Conference', location: null, date_start: '2026-02-05', date_end: '2026-02-05', link: null, is_international: false, notes: 'CC / MM attending', leads_generated: 0 },
];

// Partnerships from PR & Collabs
const partnershipsData: Omit<Partnership, 'id'>[] = [
    { partner_name: 'Nuclio', partner_type: 'Collab', contact_name: null, contact_email: null, status: 'Active', commission_percent: null, notes: null },
    { partner_name: 'Offbeat', partner_type: 'Collab', contact_name: null, contact_email: null, status: 'Prospect', commission_percent: null, notes: null },
    { partner_name: 'HR Lovers Afterwork', partner_type: 'Collab', contact_name: null, contact_email: null, status: 'Prospect', commission_percent: null, notes: null },
    { partner_name: 'Patricia Coll', partner_type: 'Referral Partner', contact_name: 'Patricia Coll', contact_email: null, status: 'Prospect', commission_percent: null, notes: null },
    { partner_name: 'Marcos Factor Humano', partner_type: 'Referral Partner', contact_name: 'Marcos', contact_email: null, status: 'Prospect', commission_percent: null, notes: null },
];

export function seedDatabase(): void {
    // Only seed if no data exists
    if (hasData()) {
        console.log('Database already has data, skipping seed');
        return;
    }

    console.log('Seeding database with initial data...');

    // Create companies and build a lookup map
    const companyMap = new Map<string, string>();
    companiesData.forEach(c => {
        const created = companiesStore.create(c);
        companyMap.set(c.name.toUpperCase(), created.id);
    });

    // Create contacts linked to companies
    const contactsToCreate = [
        { name: 'Edu Gonzalez', company: 'VF CORPORATION', owner: 'CC' as Owner },
        { name: 'Oriol Casas', company: 'CAMPER', owner: 'CC' as Owner },
        { name: 'Carol Argente', company: 'GO POP-UP', owner: 'CC' as Owner },
        { name: 'Antonio', company: 'HEY DUDE', owner: 'CC' as Owner, role: 'Papa' },
        { name: 'Carles Ros√†s', company: 'GLOVO', owner: 'CC' as Owner },
        { name: 'Leti', company: 'ABERTIS', owner: 'CC' as Owner },
        { name: 'Lekuona', company: 'BLUE BANANA', owner: 'CC' as Owner },
        { name: 'Mariona Berenguer', company: 'ON', owner: 'CC' as Owner },
        { name: 'Neiga Gaudillat', company: 'MALT', owner: 'MM' as Owner, is_vip: true },
        { name: 'Monica Garc√≠a', company: 'VOLKSWAGEN GENERAL SERVICES', owner: 'MM' as Owner, is_vip: true },
        { name: 'Erica', company: 'EDENRED', owner: 'MM' as Owner, is_vip: true },
        { name: 'Soraya', company: 'THE FORK', owner: 'MM' as Owner, is_vip: true },
        { name: 'Rosa', company: 'AMADEUS', owner: 'MM' as Owner, is_vip: true },
        { name: 'Alexandra', company: 'ATENTO', owner: 'MM' as Owner },
        { name: 'Montse', company: 'DELONGHI', owner: 'MM' as Owner },
        { name: 'Ana', company: 'NUDE PROJECT', owner: 'MM' as Owner },
        { name: 'Alfonso Bustos', company: 'RICOH', owner: 'MM' as Owner },
        { name: 'Xavier Moreno', company: 'BON AREA', owner: 'MM' as Owner },
        { name: 'Cecile', company: 'CELLNEX', owner: 'MM' as Owner },
        { name: 'Roger Navarro', company: 'LA CAIXA', owner: 'CC' as Owner },
        { name: 'Marcello', company: 'BOL', owner: 'MM' as Owner },
        { name: 'Alicia Aradilla', company: 'CAPITALISMO CONSCIENTE', owner: 'MM' as Owner },
        { name: 'Angeles', company: 'MOROCCAN OIL', owner: 'MM' as Owner },
        { name: 'Olivier', company: 'CELLNEX', owner: 'MM' as Owner },
        { name: 'Anna C', company: 'NUDE PROJECT', owner: 'MM' as Owner },
        { name: 'Josep AO', company: 'ATMELLER ORIGEN', owner: 'CC' as Owner },
        { name: 'Silvia Ferran Adria', company: 'BULLI LABS', owner: 'CC' as Owner, is_vip: true },
        { name: 'Eli', company: 'COMERTIA', owner: 'CC' as Owner, is_vip: true },
        { name: 'Lilian Duckart', company: 'FROM -- TO', owner: 'CC' as Owner, is_ambassador: true },
        { name: 'Victoria Wood', company: null, owner: 'MM' as Owner, is_vip: true },
        { name: 'Xavier Marcet', company: null, owner: 'CC' as Owner, is_vip: true },
    ];

    const contactMap = new Map<string, string>();
    contactsToCreate.forEach(c => {
        const created = contactsStore.create({
            full_name: c.name,
            company_id: c.company ? companyMap.get(c.company.toUpperCase()) || null : null,
            role: c.role || null,
            email: null,
            phone: null,
            linkedin_url: null,
            contact_type: 'Influencer',
            is_vip: c.is_vip || false,
            is_ambassador: c.is_ambassador || false,
            notes: null,
        });
        contactMap.set(c.name.toUpperCase(), created.id);
    });

    // Create deals from Opps
    const dealsToCreate = [
        { name: 'BOL Workshop', company: 'BOL', stage: 'Meeting Scheduled' as DealStage, value: 1800, owner: 'MM' as Owner, notes: 'next meeting tbc' },
        { name: 'Amadeus Leadership Training', company: 'AMADEUS', stage: 'Proposal Sent' as DealStage, value: 2000, owner: 'MM' as Owner, notes: '2026 follow up' },
        { name: 'Delonghi Workshop', company: 'DELONGHI', stage: 'Proposal Sent' as DealStage, value: 1500, owner: 'MM' as Owner, notes: null },
        { name: 'Atento Training', company: 'ATENTO', stage: 'Contacted' as DealStage, value: 1500, owner: 'MM' as Owner, notes: null },
        { name: 'Nude Project Session', company: 'NUDE PROJECT', stage: 'Meeting Scheduled' as DealStage, value: 1500, owner: 'MM' as Owner, notes: null },
        { name: 'Cellnex Training', company: 'CELLNEX', stage: 'Contacted' as DealStage, value: 2000, owner: 'MM' as Owner, notes: null },
        { name: 'Bon Area Workshop', company: 'BON AREA', stage: 'Contacted' as DealStage, value: 1800, owner: 'MM' as Owner, notes: 'tally enviat' },
        { name: 'La Caixa Leadership', company: 'LA CAIXA', stage: 'Lead' as DealStage, value: 2000, owner: 'CC' as Owner, notes: 'Deck per enviar al seu jefe' },
        { name: 'Atmeller Origen', company: 'ATMELLER ORIGEN', stage: 'Lead' as DealStage, value: 1500, owner: 'CC' as Owner, notes: 'follow up' },
        { name: 'Bulli Labs Experience', company: 'BULLI LABS', stage: 'Meeting Scheduled' as DealStage, value: 2000, owner: 'CC' as Owner, notes: 'sopar 4 febrer' },
        { name: 'Comertia Session', company: 'COMERTIA', stage: 'Lead' as DealStage, value: 1500, owner: 'CC' as Owner, notes: 'Pendent cafe' },
        { name: 'From--To Collab', company: 'FROM -- TO', stage: 'Meeting Scheduled' as DealStage, value: 1500, owner: 'CC' as Owner, notes: 'buscar sinergies' },
    ];

    dealsToCreate.forEach(d => {
        dealsStore.create({
            deal_name: d.name,
            company_id: companyMap.get(d.company.toUpperCase()) || null,
            contact_id: null,
            deal_value_eur: d.value,
            deal_stage: d.stage,
            expected_close_date: null,
            source: 'Network' as any,
            source_detail: null,
            owner: d.owner,
            lost_reason: null,
            notes: d.notes,
            closed_at: null,
        });
    });

    // Seed events
    eventsData.forEach(e => eventsStore.create(e));

    // Seed partnerships
    partnershipsData.forEach(p => partnershipsStore.create(p));

    console.log('Database seeded successfully!');
    console.log(`- ${companiesStore.getAll().length} companies`);
    console.log(`- ${contactsStore.getAll().length} contacts`);
    console.log(`- ${dealsStore.getAll().length} deals`);
    console.log(`- ${eventsStore.getAll().length} events`);
    console.log(`- ${partnershipsStore.getAll().length} partnerships`);
}
¿§*cascade082Efile:///c:/Users/carla/Desktop/personal/AYAM/CRM_AYAM/src/lib/seed.ts