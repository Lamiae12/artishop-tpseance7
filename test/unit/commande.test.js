const { expect } = require("chai");
const sinon = require("sinon");
const { passerCommande } = require("../../src/commande");

describe("Commande – paiement simulé (stub)", () => {
  let lignes;
  let options;
  let paiement;

  beforeEach(() => {
    lignes = [{ price: 250, quantity: 2 }];
    options = { ville: "Rabat", codes: [] };
    paiement = { debiter: sinon.stub() };
  });

  it("renvoie PAYEE et débite le montant exact si le paiement est accepté", async () => {
    paiement.debiter.resolves({ ok: true, id: "TX-TEST" });

    const resultat = await passerCommande(lignes, options, paiement);

    sinon.assert.calledOnceWithExactly(paiement.debiter, 535);
    expect(resultat).to.deep.equal({ statut: "PAYEE", total: 535, transaction: "TX-TEST" });
  });

  it("renvoie REFUSEE si le paiement est refusé", async () => {
    paiement.debiter.resolves({ ok: false });

    const resultat = await passerCommande(lignes, options, paiement);

    sinon.assert.calledOnceWithExactly(paiement.debiter, 535);
    expect(resultat).to.deep.equal({ statut: "REFUSEE", total: 535 });
  });
});
