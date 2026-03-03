--Create tables
create table sara_c.customer(
	id uuid primary key default gen_random_uuid(),
	full_name varchar(100) not null,
	email varchar(100) unique not null,
	adress varchar(150) not null,
	phone_number integer not null,
	created_at timestamp default current_timestamp
);

create table sara_c.transaction(
	id varchar(100) primary key,
	transaction_date date not null,
	total numeric(100, 2),
	customer_id uuid,
	constraint fk_customer_id foreign key (customer_id) references sara_c.customer(id)
		on delete set null
		on update cascade
);

create table sara_c.products(
	id varchar(100) primary key,
	name varchar(100) not null,
	category varchar(100) unique not null,
	unit_price numeric(100, 2) not null,
	created_at timestamp default current_timestamp
);
alter table sara_c.products drop constraint products_category_key;

create table sara_c.supplier(
	id uuid primary key default gen_random_uuid(),
	name varchar(100) not null,
	email varchar(100) unique not null,
	created_at timestamp default current_timestamp
);

create table sara_c.transaction_items(
	id uuid primary key default gen_random_uuid(),
	transaction_id varchar(100),
	product_id varchar(100),
	supplier_id uuid,
	quantity integer not null,
	constraint fk_transaction_id foreign key (transaction_id) references sara_c.transaction(id)
		on delete cascade
		on update cascade,
	constraint fk_product_id foreign key (product_id) references sara_c.products(id)
		on delete set null
		on update cascade,
	constraint fk_supplier_id foreign key (supplier_id) references sara_c.supplier(id)
		on delete set null
		on update cascade
);   ddddd  


-- CREATE A TABLE TO UPLOAD ALL INFORMATION
alter table sara_c.customer alter column phone_number type bigint;

create table sara_c.alldata(
	transaction varchar(100),
	date date,
	customer_name varchar(100),
	customer_email varchar(100),
	customer_adress varchar(150),
	customer_phone bigint,
	product_category varchar(100),
	product_sku varchar(100),
	product_name varchar(100),
	unit_price numeric(100, 2),
	quantity integer,
	total_line_value numeric(100, 2),
	supplier_name varchar(100),
	supplier_email varchar(100)
);

--INSERT DATA

-- 1. customers

insert into sara_c.customer (full_name, email, adress, phone_number)
select customer_name, customer_email, customer_address, customer_phone
from sara_c.alldata
on conflict (email) do nothing;

-- 2. supplier

insert into sara_c.supplier (name, email)
select supplier_name, supplier_email
from sara_c.alldata
on conflict (email) do nothing;

--3. products

insert into sara_c.products (id, name, category, unit_price)
select product_sku, product_name, product_category, unit_price
from sara_c.alldata
on conflict (id) do nothing;

--4. transactions

select transaction_id, sum(a.quantity*a.unit_price)
from sara_c.alldata a 
group by a.transaction_id;


insert into sara_c.transaction (id, transaction_date, total, customer_id)
select transaction_id, date, 
	(select transaction_id, sum(a.quantity*a.unit_price)
	from sara_c.alldata a 
	group by a.transaction_id), 
	(select c.id
	from sara_c.customer c
	inner join sara_c.alldata a
	on a.customer_email= c.email)S
from sara_c.alldata
on conflict (id) do nothing;











