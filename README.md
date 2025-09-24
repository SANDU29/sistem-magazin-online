# sistem-magazin-online

URL	Method	Admin	Query/Body	Descriere
/list	GET	Nu	-	Listare produse
/details/{id}	GET	Nu	-	Detalii produs dupa ID
/users	GET	Nu	-	Listare utilizatori
/search	GET	Nu	name, minPrice, maxPrice	Cautare produse dupa criterii
/search/name/{name}	GET	Nu	-	Cautare produse dupa nume (nume in MAJUSCULE)
/admin/edit/{id}	PUT	Da	{"name":"...", "price":...}	Editare produs
/admin/delete/{id}	DELETE	Da	-	Stergere produs

