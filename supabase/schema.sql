-- Smart Rent Car: eseguire una volta in Supabase > SQL Editor.
create table if not exists settings (key text primary key, value jsonb not null);

create table if not exists media (
  id integer generated always as identity primary key,
  mime text not null,
  data text not null,
  created_at timestamptz not null default now()
);

create table if not exists cars (
  id integer generated always as identity primary key,
  name text not null,
  category text not null default '',
  seats integer,
  transmission text not null default '',
  fuel text not null default '',
  plate text not null default '',
  price_per_day numeric(8,2),
  description text not null default '',
  image_id integer references media(id) on delete set null,
  active boolean not null default true,
  position integer not null default 0
);

create table if not exists bookings (
  id integer generated always as identity primary key,
  car_id integer references cars(id) on delete set null,
  car_name text not null,
  start_at timestamp not null,
  end_at timestamp not null,
  name text not null,
  phone text not null,
  email text not null default '',
  notes text not null default '',
  status text not null default 'nuova' check (status in ('nuova','confermata','annullata')),
  created_at timestamptz not null default now()
);

alter table cars add column if not exists description_en text not null default '';
alter table bookings add column if not exists lang text not null default 'it';
alter table bookings add column if not exists total numeric(8,2);

create table if not exists contract_templates (
  id integer generated always as identity primary key,
  name text not null,
  body text not null
);

create table if not exists contracts (
  id integer generated always as identity primary key,
  title text not null,
  customer_name text not null,
  contract_date date not null,
  fields jsonb not null default '{}'::jsonb,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists push_subscriptions (endpoint text primary key, data jsonb not null);
alter table push_subscriptions enable row level security;

create table if not exists login_attempts (ip text not null, at timestamptz not null default now());

create index if not exists bookings_car_idx on bookings (car_id, start_at);
create index if not exists contracts_date_idx on contracts (contract_date);

-- Blocca l'accesso dalle API pubbliche di Supabase: i dati li legge solo il server del sito.
alter table settings enable row level security;
alter table media enable row level security;
alter table cars enable row level security;
alter table bookings enable row level security;
alter table contract_templates enable row level security;
alter table contracts enable row level security;
alter table login_attempts enable row level security;

-- Dati iniziali (si modificano dall'area riservata).
insert into cars (name, category, seats, transmission, fuel, description, position)
select * from (values
  ('Utilitaria (esempio)', 'City car', 5, 'Manuale', 'Benzina', 'Scheda di esempio: sostituiscila con un''auto della flotta.', 1),
  ('Berlina (esempio)', 'Compatta', 5, 'Manuale', 'Diesel', 'Scheda di esempio: sostituiscila con un''auto della flotta.', 2),
  ('SUV (esempio)', 'SUV', 5, 'Automatico', 'Ibrida', 'Scheda di esempio: sostituiscila con un''auto della flotta.', 3)
) as v where not exists (select 1 from cars);

insert into contract_templates (name, body)
select 'Noleggio senza conducente (bozza)', $t$CONTRATTO DI NOLEGGIO DI VEICOLO SENZA CONDUCENTE

Tra {{azienda_nome}}, P.IVA {{azienda_piva}}, con sede in {{azienda_indirizzo}} (il Locatore)
e {{cliente_nome}}, codice fiscale {{codice_fiscale}}, nato/a a {{nato_a}} il {{nato_il}}, residente in {{residenza}}, telefono {{telefono}}, email {{email}} (il Cliente),
titolare della patente n. {{patente_numero}} con scadenza {{patente_scadenza}}.

1. Veicolo
Il Locatore concede in noleggio il veicolo {{auto}}, targa {{targa}}.

2. Durata
Ritiro: {{ritiro}}. Riconsegna: {{riconsegna}}.

3. Corrispettivo
Prezzo concordato: {{prezzo}}. Deposito cauzionale: {{cauzione}}. Chilometri inclusi: {{km}}.

4. Obblighi del Cliente
Il Cliente si impegna a usare il veicolo con diligenza, a non cederlo a terzi non autorizzati, a riconsegnarlo nelle condizioni in cui l'ha ricevuto e a rispondere delle sanzioni per violazioni del Codice della Strada commesse durante il noleggio.

5. Sinistri e danni
Il Cliente deve comunicare immediatamente al Locatore ogni sinistro, furto o danno.

6. Note
{{note}}

Data: {{data_contratto}}

Il Locatore ______________________        Il Cliente ______________________

Ai sensi degli artt. 1341 e 1342 c.c. il Cliente approva specificamente i punti 4 e 5.

Il Cliente ______________________$t$
where not exists (select 1 from contract_templates);
