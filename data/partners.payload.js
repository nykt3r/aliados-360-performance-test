export const partnerNames = {
  default: "Aliados 360",
  updated: "Aliados 360 Updated",
  another: "Partner Secundario",
};

export const getPartnerByIdPayload = {
  existingPartner: {
    id: "1a2b3c4d-0001",
    expectedName: "Tech Solutions S.A.S", 
  },
  nonExistingId: "no-exists-999999"
};

export const createPartnerPayload = {
  validRequest: {
    name: partnerNames.default,
  },
  anotherValidRequest: {
    name: partnerNames.another,
  },
  invalidRequests: {
    emptyName: {
      name: "",
    },
    blankName: {
      name: "   ",
    },
    nullName: {
      name: null
    },
    undefinedName: {
      name: undefined
    },
  },
};

export const updatePartnerPayload = {
  targetId: "1a2b3c4d-0002",
  validRequests: {
    updateName: {
      name: partnerNames.updated,
    },
    updateActive: {
      active: false,
    },
    updateNameAndActive: {
      name: partnerNames.updated,
      active: false,
    },
    updateWithEmptyBody: {},
  },
  invalidRequests: {
    invalidId: "non-existing-id-999999",
    nonExistingId: "1a2b3c4d-9999",
    emptyName: {
      name: "",
    },
    blankName: {
      name: "   ",
    },
    shortName: {
      name: "ab",
    },
    invalidNameType: {
      name: 123
    },
    invalidActiveType: {
      active: "true"
    },
  },
}
