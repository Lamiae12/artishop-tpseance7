const { expect } = require("chai");
const { verifierQuantite, calculerTotal } = require("../../src/panier");

// TC01 à TC06 sont les cas de l'activité 4. TC07 est réservé au kata TDD.
describe("Panier – règles métier", () => {
  let tajine;

  beforeEach(() => {
    // Fixture commune : tajine de Safi à 250 MAD, stock de 12 unités.
    tajine = { price: 250, stock: 12 };
  });

  describe("verifierQuantite", () => {
    it("TC01 - refuse la quantité minimale invalide (0)", () => {
      expect(() => verifierQuantite(0, tajine.stock)).to.throw(RangeError);
    });

    it("TC02 - accepte la limite basse valide (1)", () => {
      expect(() => verifierQuantite(1, tajine.stock)).not.to.throw();
    });

    it("TC03 - accepte la limite haute valide (12)", () => {
      expect(() => verifierQuantite(12, tajine.stock)).not.to.throw();
    });

    it("TC04 - refuse la quantité au-dessus du stock (13)", () => {
      expect(() => verifierQuantite(13, tajine.stock)).to.throw(RangeError, "Stock insuffisant");
    });
  });

  describe("calculerTotal et livraison", () => {
    it("TC05 - ajoute 35 MAD de livraison sous le seuil de 1 000 MAD", () => {
      const total = calculerTotal(
        [{ price: tajine.price, quantity: 2 }],
        { ville: "Rabat" }
      );

      expect(total).to.equal(535);
    });

    it("TC06 - offre la livraison dès 1 000 MAD après remise", () => {
      const total = calculerTotal(
        [{ price: tajine.price, quantity: 4 }],
        { ville: "Rabat" }
      );

      expect(total).to.equal(1000);
    });

    it("TC07 - n'applique RAMADAN20 qu'une seule fois", () => {
      const total = calculerTotal(
        [{ price: tajine.price, quantity: 2 }],
        { ville: "Rabat", codes: ["RAMADAN20", "RAMADAN20"] }
      );

      expect(total).to.equal(435);
    });
  });
});
