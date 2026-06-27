window.TILE_CATALOG = {
  directions: ["N", "W", "S", "E"],
  directionNames: {
    N: "North",
    W: "West",
    S: "South",
    E: "East"
  },
  changeableIds: [
    "N1", "W1", "S1", "E1",
    "N2", "W2", "S2", "E2",
    "N3", "W3", "S3", "E3"
  ],
  base: {
    1: {
      kind: "base",
      terrain: "Mountain-Forest",
      actionColor: "gray-green",
      actions: [{ kind: "build" }, { kind: "resource", resources: ["amber", "crystal"] }]
    },
    2: {
      kind: "base",
      terrain: "Forest",
      actionColor: "green",
      actions: [{ kind: "build" }, { kind: "resource", resources: ["amber"] }]
    },
    3: {
      kind: "base",
      terrain: "Shore",
      actionColor: "yellow",
      actions: [{ kind: "build" }, { kind: "resource", resources: ["shell"] }]
    }
  },
  disaster: {
    Rockslide: {
      1: {
        kind: "rockslide",
        terrain: "Mountain",
        actionColor: "gray",
        actions: [{ kind: "resource", resources: ["crystal"] }, { kind: "build" }]
      },
      2: {
        kind: "rockslide",
        terrain: "Mountain-Shore",
        actionColor: "gray-yellow",
        actions: [{ kind: "resource", resources: ["crystal", "shell"] }, { kind: "build" }]
      },
      3: {
        kind: "rockslide",
        terrain: "Shore-Ocean",
        actionColor: "yellow-blue",
        actions: [{ kind: "resource", resources: ["shell", "pearl"] }, { kind: "build" }]
      }
    },
    RockslidedFlood: {
      1: {
        kind: "rockslidedFlood",
        terrain: "Ocean-Mountain",
        actionColor: "blue-gray",
        actions: [{ kind: "resource", resources: ["pearl", "crystal"] }, { kind: "build" }]
      },
      2: {
        kind: "rockslidedFlood",
        terrain: "Mountain-Shore-Ocean",
        actionColor: "gray-yellow-blue",
        actions: [{ kind: "resource", resources: ["crystal", "shell", "pearl"] }, { kind: "build" }]
      },
      3: {
        kind: "rockslidedFlood",
        terrain: "Ocean-Shore-Forest",
        actionColor: "blue-yellow-green",
        actions: [{ kind: "resource", resources: ["pearl", "shell", "amber"] }, { kind: "build" }]
      }
    },
    Flood: {
      1: {
        kind: "flood",
        terrain: "Shore-Forest",
        actionColor: "yellow-green",
        actions: [{ kind: "resource", resources: ["shell", "amber"] }, { kind: "build" }]
      },
      2: {
        kind: "flood",
        terrain: "Forest-Ocean",
        actionColor: "green-blue",
        actions: [{ kind: "resource", resources: ["amber", "pearl"] }, { kind: "build" }]
      },
      3: {
        kind: "flood",
        terrain: "Ocean",
        actionColor: "blue",
        actions: [{ kind: "resource", resources: ["pearl"] }, { kind: "build" }]
      }
    },
    FloodedRockslide: {
      1: {
        kind: "floodedRockslide",
        terrain: "Shore-Forest-Mountain",
        actionColor: "yellow-green-gray",
        actions: [{ kind: "resource", resources: ["shell", "amber", "crystal"] }, { kind: "build" }]
      },
      2: {
        kind: "floodedRockslide",
        terrain: "Mountain-Forest-Ocean",
        actionColor: "gray-green-blue",
        actions: [{ kind: "resource", resources: ["crystal", "amber", "pearl"] }, { kind: "build" }]
      },
      3: {
        kind: "floodedRockslide",
        terrain: "Ocean-Shore-Forest-Mountain",
        actionColor: "blue-yellow-green-gray",
        actions: [{ kind: "resource", resources: ["pearl", "shell", "amber", "crystal"] }, { kind: "build" }]
      }
    }
  }
};
