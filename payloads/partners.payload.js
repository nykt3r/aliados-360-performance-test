export const partnerNames = {
  default: "Aliados 360 Test",
  updated: "Aliados 360 Updated",
  another: "Another Partner Test",
};

export const getPartnerByIdPayload = {
  existingPartner: {
    id: "11111111-1111-1111-1111-111111111111",
    expectedName: "Microsoft",
  },
  nonExistingId: "11111111-1111-1111-1111-111111111110",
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
      name: null,
    },
    undefinedName: {
      name: undefined,
    },
  },
};

export const updatePartnerPayload = {
  targetId: "22222222-2222-2222-2222-222222222222",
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
    nonExistingId: "22222222-2222-2222-2222-222222222220",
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
      name: 123,
    },
    invalidActiveType: {
      active: "true",
    },
  },
};
