var bewerbung_1 = {
    "titel": "IT Support",
    "unternehmen": "Landau",
    "status": "GESENDET",
};
var bewerbung_2 = {
    "titel": "Software Entwickler",
    "unternehmen": "VW",
    "status": "VORSTELLUNGSGEPRÄCH",
};
var bewerbung_3 = {
    "titel": "Data Analyst",
    "unternehmen": "Mercedes",
    "status": "ZUSAGE",
};

const bewerbungen = [bewerbung_1, bewerbung_2, bewerbung_3];

function filterByStatus(status, bewerbungen){
    return bewerbungen.filter(bewerbung => bewerbung.status === status);
}

console.log(filterByStatus("ZUSAGE", bewerbungen));