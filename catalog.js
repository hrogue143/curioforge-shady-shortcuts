const EDITIONS = {
  "photoshop": {
    "name": "Photoshop",
    "badge": "Ps",
    "version": "Photoshop 2025 (26.x)",
    "groups": [
      {
        "parent": "move",
        "tools": [
          {
            "id": "move",
            "name": "Move",
            "key": "V",
            "alt": [],
            "use": "Repositions layers, selections, and guides."
          },
          {
            "id": "artboard",
            "name": "Artboard",
            "key": "V",
            "alt": [],
            "use": "Creates, selects, and resizes artboards within a document."
          }
        ]
      },
      {
        "parent": "rectangular-marquee",
        "tools": [
          {
            "id": "rectangular-marquee",
            "name": "Rectangular Marquee",
            "key": "M",
            "alt": [],
            "use": "Creates a rectangular or square pixel selection."
          },
          {
            "id": "elliptical-marquee",
            "name": "Elliptical Marquee",
            "key": "M",
            "alt": [],
            "use": "Creates an elliptical or circular pixel selection."
          },
          {
            "id": "single-row-marquee",
            "name": "Single Row Marquee",
            "key": "",
            "alt": [],
            "use": "Selects one horizontal row of pixels across the document."
          },
          {
            "id": "single-column-marquee",
            "name": "Single Column Marquee",
            "key": "",
            "alt": [],
            "use": "Selects one vertical column of pixels from top to bottom."
          }
        ]
      },
      {
        "parent": "selection-brush",
        "tools": [
          {
            "id": "selection-brush",
            "name": "Selection Brush",
            "key": "L",
            "alt": [],
            "use": "Adds or subtracts selection areas with a brush or lasso gesture and a colored overlay."
          },
          {
            "id": "lasso",
            "name": "Lasso",
            "key": "L",
            "alt": [],
            "use": "Draws a freehand selection boundary as you drag."
          },
          {
            "id": "polygonal-lasso",
            "name": "Polygonal Lasso",
            "key": "L",
            "alt": [],
            "use": "Connects the points you click with straight selection edges."
          },
          {
            "id": "magnetic-lasso",
            "name": "Magnetic Lasso",
            "key": "L",
            "alt": [],
            "use": "Snaps a selection boundary to contrasting edges as you trace."
          }
        ]
      },
      {
        "parent": "object-selection",
        "tools": [
          {
            "id": "object-selection",
            "name": "Object Selection",
            "key": "W",
            "alt": [],
            "use": "Finds and selects an object under the pointer or inside a rough selection region."
          },
          {
            "id": "quick-selection",
            "name": "Quick Selection",
            "key": "W",
            "alt": [],
            "use": "Expands a selection as you brush across similar textures and colors."
          },
          {
            "id": "magic-wand",
            "name": "Magic Wand",
            "key": "W",
            "alt": [],
            "use": "Selects pixels within the color tolerance of a clicked pixel."
          }
        ]
      },
      {
        "parent": "crop",
        "tools": [
          {
            "id": "crop",
            "name": "Crop",
            "key": "C",
            "alt": [],
            "use": "Trims or expands the canvas and can straighten the composition."
          },
          {
            "id": "perspective-crop",
            "name": "Perspective Crop",
            "key": "C",
            "alt": [],
            "use": "Crops the image while correcting perspective from four placed corners."
          },
          {
            "id": "slice",
            "name": "Slice",
            "key": "C",
            "alt": [],
            "use": "Divides an image into exportable rectangular slices."
          },
          {
            "id": "slice-select",
            "name": "Slice Select",
            "key": "C",
            "alt": [],
            "use": "Selects, moves, and resizes existing slices."
          }
        ]
      },
      {
        "parent": "frame",
        "tools": [
          {
            "id": "frame",
            "name": "Frame",
            "key": "K",
            "alt": [],
            "use": "Creates a placeholder that masks an image to its frame."
          }
        ]
      },
      {
        "parent": "eyedropper",
        "tools": [
          {
            "id": "eyedropper",
            "name": "Eyedropper",
            "key": "I",
            "alt": [],
            "use": "Samples a color from an image for painting or editing."
          },
          {
            "id": "color-sampler",
            "name": "Color Sampler",
            "key": "I",
            "alt": [],
            "use": "Places persistent sample points so the Info panel can compare color values."
          },
          {
            "id": "ruler",
            "name": "Ruler",
            "key": "I",
            "alt": [],
            "use": "Measures the distance and angle between points in an image."
          },
          {
            "id": "note",
            "name": "Note",
            "key": "I",
            "alt": [],
            "use": "Attaches a text annotation to a location in a document."
          },
          {
            "id": "count",
            "name": "Count",
            "key": "I",
            "alt": [],
            "use": "Places numbered markers and records how many points you mark."
          }
        ]
      },
      {
        "parent": "spot-healing-brush",
        "tools": [
          {
            "id": "spot-healing-brush",
            "name": "Spot Healing Brush",
            "key": "J",
            "alt": [],
            "use": "Repairs small blemishes using pixels sampled automatically from the surroundings."
          },
          {
            "id": "remove",
            "name": "Remove",
            "key": "J",
            "alt": [],
            "use": "Paints over unwanted elements and reconstructs the image behind them."
          },
          {
            "id": "healing-brush",
            "name": "Healing Brush",
            "key": "J",
            "alt": [],
            "use": "Blends texture from a chosen sample with the tone and shading of the target."
          },
          {
            "id": "patch",
            "name": "Patch",
            "key": "J",
            "alt": [],
            "use": "Repairs a selected region by blending texture from another area."
          },
          {
            "id": "content-aware-move",
            "name": "Content-Aware Move",
            "key": "J",
            "alt": [],
            "use": "Moves or extends selected content while blending the result with its surroundings."
          },
          {
            "id": "red-eye",
            "name": "Red Eye",
            "key": "J",
            "alt": [],
            "use": "Removes red flash reflections from eyes."
          }
        ]
      },
      {
        "parent": "brush",
        "tools": [
          {
            "id": "brush",
            "name": "Brush",
            "key": "B",
            "alt": [],
            "use": "Paints foreground color with a brush tip and configurable softness."
          },
          {
            "id": "pencil",
            "name": "Pencil",
            "key": "B",
            "alt": [],
            "use": "Paints hard-edged, non-antialiased strokes."
          },
          {
            "id": "color-replacement",
            "name": "Color Replacement",
            "key": "B",
            "alt": [],
            "use": "Replaces sampled colors as you paint while retaining image detail."
          },
          {
            "id": "mixer-brush",
            "name": "Mixer Brush",
            "key": "B",
            "alt": [],
            "use": "Mixes canvas colors with paint on the brush to simulate wet painting."
          },
          {
            "id": "adjustment-brush",
            "name": "Adjustment Brush",
            "key": "B",
            "alt": [],
            "use": "Paints localized, editable adjustment layers with masks."
          }
        ]
      },
      {
        "parent": "clone-stamp",
        "tools": [
          {
            "id": "clone-stamp",
            "name": "Clone Stamp",
            "key": "S",
            "alt": [],
            "use": "Copies image pixels from a chosen source onto another area."
          },
          {
            "id": "pattern-stamp",
            "name": "Pattern Stamp",
            "key": "S",
            "alt": [],
            "use": "Paints with a selected repeating pattern."
          }
        ]
      },
      {
        "parent": "history-brush",
        "tools": [
          {
            "id": "history-brush",
            "name": "History Brush",
            "key": "Y",
            "alt": [],
            "use": "Paints selected areas back to pixels from a chosen history state or snapshot."
          },
          {
            "id": "art-history-brush",
            "name": "Art History Brush",
            "key": "Y",
            "alt": [],
            "use": "Transforms pixels from a history state into stylized painted strokes."
          }
        ]
      },
      {
        "parent": "eraser",
        "tools": [
          {
            "id": "eraser",
            "name": "Eraser",
            "key": "E",
            "alt": [],
            "use": "Removes pixels as you brush, exposing transparency or the background color."
          },
          {
            "id": "background-eraser",
            "name": "Background Eraser",
            "key": "E",
            "alt": [],
            "use": "Samples color beneath its brush and erases matching pixels while protecting contrasting edges."
          },
          {
            "id": "magic-eraser",
            "name": "Magic Eraser",
            "key": "E",
            "alt": [],
            "use": "Erases similarly colored pixels in a clicked region."
          }
        ]
      },
      {
        "parent": "gradient",
        "tools": [
          {
            "id": "gradient",
            "name": "Gradient",
            "key": "G",
            "alt": [],
            "use": "Creates a gradual transition between colors or levels of transparency."
          },
          {
            "id": "paint-bucket",
            "name": "Paint Bucket",
            "key": "G",
            "alt": [],
            "use": "Fills a region of similar color with the foreground color or pattern."
          }
        ]
      },
      {
        "parent": "blur",
        "tools": [
          {
            "id": "blur",
            "name": "Blur",
            "key": "",
            "alt": [],
            "use": "Softens local detail as you brush."
          },
          {
            "id": "sharpen",
            "name": "Sharpen",
            "key": "",
            "alt": [],
            "use": "Increases contrast across local edges as you brush."
          },
          {
            "id": "smudge",
            "name": "Smudge",
            "key": "",
            "alt": [],
            "use": "Pushes and blends existing pixels in the direction of a stroke."
          }
        ]
      },
      {
        "parent": "dodge",
        "tools": [
          {
            "id": "dodge",
            "name": "Dodge",
            "key": "O",
            "alt": [],
            "use": "Lightens local tones where you brush."
          },
          {
            "id": "burn",
            "name": "Burn",
            "key": "O",
            "alt": [],
            "use": "Darkens local tones where you brush."
          },
          {
            "id": "sponge",
            "name": "Sponge",
            "key": "O",
            "alt": [],
            "use": "Increases or decreases color saturation where you brush."
          }
        ]
      },
      {
        "parent": "pen",
        "tools": [
          {
            "id": "pen",
            "name": "Pen",
            "key": "P",
            "alt": [],
            "use": "Builds precise paths with straight segments and Bézier curves."
          },
          {
            "id": "freeform-pen",
            "name": "Freeform Pen",
            "key": "P",
            "alt": [],
            "use": "Builds a path by following a freehand stroke."
          },
          {
            "id": "curvature-pen",
            "name": "Curvature Pen",
            "key": "P",
            "alt": [],
            "use": "Builds and adjusts smoothly connected path segments from placed points."
          },
          {
            "id": "content-aware-tracing",
            "name": "Content-Aware Tracing",
            "key": "P",
            "alt": [],
            "use": "Detects an image edge and converts that edge into a path."
          },
          {
            "id": "add-anchor-point",
            "name": "Add Anchor Point",
            "key": "",
            "alt": [],
            "use": "Inserts a new anchor on an existing path segment."
          },
          {
            "id": "delete-anchor-point",
            "name": "Delete Anchor Point",
            "key": "",
            "alt": [],
            "use": "Removes an anchor from an existing path."
          },
          {
            "id": "convert-point",
            "name": "Convert Point",
            "key": "",
            "alt": [],
            "use": "Changes anchor points between corner and smooth types and adjusts their handles."
          }
        ]
      },
      {
        "parent": "horizontal-type",
        "tools": [
          {
            "id": "horizontal-type",
            "name": "Horizontal Type",
            "key": "T",
            "alt": [],
            "use": "Creates and edits horizontal text on a type layer."
          },
          {
            "id": "vertical-type",
            "name": "Vertical Type",
            "key": "T",
            "alt": [],
            "use": "Creates and edits text set in vertical columns."
          },
          {
            "id": "vertical-type-mask",
            "name": "Vertical Type Mask",
            "key": "T",
            "alt": [],
            "use": "Creates a selection shaped like vertically arranged letters."
          },
          {
            "id": "horizontal-type-mask",
            "name": "Horizontal Type Mask",
            "key": "T",
            "alt": [],
            "use": "Creates a selection shaped like horizontal text."
          }
        ]
      },
      {
        "parent": "path-selection",
        "tools": [
          {
            "id": "path-selection",
            "name": "Path Selection",
            "key": "A",
            "alt": [],
            "use": "Selects and moves an entire path component."
          },
          {
            "id": "direct-selection",
            "name": "Direct Selection",
            "key": "A",
            "alt": [],
            "use": "Selects individual anchors, path segments, or direction handles."
          }
        ]
      },
      {
        "parent": "rectangle",
        "tools": [
          {
            "id": "rectangle",
            "name": "Rectangle",
            "key": "U",
            "alt": [],
            "use": "Draws rectangular shapes and paths, including rounded corners through its settings."
          },
          {
            "id": "ellipse",
            "name": "Ellipse",
            "key": "U",
            "alt": [],
            "use": "Draws elliptical or circular shapes and paths."
          },
          {
            "id": "triangle",
            "name": "Triangle",
            "key": "U",
            "alt": [],
            "use": "Draws triangular shapes or paths."
          },
          {
            "id": "polygon",
            "name": "Polygon",
            "key": "U",
            "alt": [],
            "use": "Draws straight-sided polygons with a chosen number of sides."
          },
          {
            "id": "star",
            "name": "Star",
            "key": "U",
            "alt": [],
            "use": "Draws live stars with adjustable points, radii, and corner rounding."
          },
          {
            "id": "line",
            "name": "Line",
            "key": "U",
            "alt": [],
            "use": "Draws straight line shapes or paths with configurable stroke options."
          },
          {
            "id": "custom-shape",
            "name": "Custom Shape",
            "key": "U",
            "alt": [],
            "use": "Draws a vector shape chosen from the custom shape library."
          }
        ]
      },
      {
        "parent": "hand",
        "tools": [
          {
            "id": "hand",
            "name": "Hand",
            "key": "H",
            "alt": [],
            "use": "Pans the document view without moving layers or pixels."
          },
          {
            "id": "rotate-view",
            "name": "Rotate View",
            "key": "R",
            "alt": [],
            "use": "Rotates the viewing angle of the canvas while preserving the image orientation."
          }
        ]
      },
      {
        "parent": "zoom",
        "tools": [
          {
            "id": "zoom",
            "name": "Zoom",
            "key": "Z",
            "alt": [],
            "use": "Changes document magnification."
          }
        ]
      }
    ]
  },
  "illustrator": {
    "name": "Illustrator",
    "badge": "Ai",
    "version": "Illustrator 2025 (29.x)",
    "groups": [
      {
        "parent": "selection",
        "tools": [
          {
            "id": "selection",
            "name": "Selection",
            "key": "V",
            "alt": [],
            "use": "Selects and transforms entire objects or groups."
          }
        ]
      },
      {
        "parent": "direct-selection",
        "tools": [
          {
            "id": "direct-selection",
            "name": "Direct Selection",
            "key": "A",
            "alt": [],
            "use": "Selects individual anchors or path segments for editing."
          },
          {
            "id": "group-selection",
            "name": "Group Selection",
            "key": "",
            "alt": [],
            "use": "Selects an object in a group, then expands the selection to enclosing groups on successive clicks."
          }
        ]
      },
      {
        "parent": "magic-wand",
        "tools": [
          {
            "id": "magic-wand",
            "name": "Magic Wand",
            "key": "Y",
            "alt": [],
            "use": "Selects objects with matching appearance attributes within a tolerance."
          }
        ]
      },
      {
        "parent": "lasso",
        "tools": [
          {
            "id": "lasso",
            "name": "Lasso",
            "key": "Q",
            "alt": [],
            "use": "Draws a freehand selection around objects or individual anchor points."
          }
        ]
      },
      {
        "parent": "pen",
        "tools": [
          {
            "id": "pen",
            "name": "Pen",
            "key": "P",
            "alt": [],
            "use": "Builds connected path segments from the anchors and handles you place."
          },
          {
            "id": "add-anchor-point",
            "name": "Add Anchor Point",
            "key": "+",
            "alt": [],
            "use": "Inserts an anchor on an existing path while retaining its shape."
          },
          {
            "id": "delete-anchor-point",
            "name": "Delete Anchor Point",
            "key": "-",
            "alt": [],
            "use": "Removes an anchor and reconnects the neighboring path segments."
          },
          {
            "id": "anchor-point",
            "name": "Anchor Point",
            "key": "Shift+C",
            "alt": [],
            "use": "Converts corner and smooth anchors and reshapes path segments by dragging."
          }
        ]
      },
      {
        "parent": "curvature",
        "tools": [
          {
            "id": "curvature",
            "name": "Curvature",
            "key": "Shift+`",
            "alt": [],
            "use": "Draws and edits curves through points without dragging separate direction handles."
          }
        ]
      },
      {
        "parent": "type",
        "tools": [
          {
            "id": "type",
            "name": "Type",
            "key": "T",
            "alt": [],
            "use": "Adds point text or creates a text area by dragging."
          },
          {
            "id": "area-type",
            "name": "Area Type",
            "key": "",
            "alt": [],
            "use": "Turns an existing closed path into a container for flowing text."
          },
          {
            "id": "type-on-a-path",
            "name": "Type on a Path",
            "key": "",
            "alt": [],
            "use": "Places a horizontal text run along a path."
          },
          {
            "id": "vertical-type",
            "name": "Vertical Type",
            "key": "",
            "alt": [],
            "use": "Creates a vertical run of editable text."
          },
          {
            "id": "vertical-area-type",
            "name": "Vertical Area Type",
            "key": "",
            "alt": [],
            "use": "Fills an existing shape with vertical text."
          },
          {
            "id": "vertical-type-on-a-path",
            "name": "Vertical Type on a Path",
            "key": "",
            "alt": [],
            "use": "Places vertically oriented characters along an existing path."
          },
          {
            "id": "touch-type",
            "name": "Touch Type",
            "key": "Shift+T",
            "alt": [],
            "use": "Transforms individual characters while keeping the word editable."
          }
        ]
      },
      {
        "parent": "line-segment",
        "tools": [
          {
            "id": "line-segment",
            "name": "Line Segment",
            "key": "\\",
            "alt": [],
            "use": "Draws an independent straight line between two points."
          },
          {
            "id": "arc",
            "name": "Arc",
            "key": "",
            "alt": [],
            "use": "Draws an individual curved segment with an adjustable arc."
          },
          {
            "id": "spiral",
            "name": "Spiral",
            "key": "",
            "alt": [],
            "use": "Draws a spiral path with progressively changing radius."
          },
          {
            "id": "rectangular-grid",
            "name": "Rectangular Grid",
            "key": "",
            "alt": [],
            "use": "Builds a grid made of rectangular cells."
          },
          {
            "id": "polar-grid",
            "name": "Polar Grid",
            "key": "",
            "alt": [],
            "use": "Builds a circular grid from concentric rings and radial divisions."
          }
        ]
      },
      {
        "parent": "rectangle",
        "tools": [
          {
            "id": "rectangle",
            "name": "Rectangle",
            "key": "M",
            "alt": [],
            "use": "Draws rectangles and squares."
          },
          {
            "id": "rounded-rectangle",
            "name": "Rounded Rectangle",
            "key": "",
            "alt": [],
            "use": "Draws a rectangle with rounded corners from the start."
          },
          {
            "id": "ellipse",
            "name": "Ellipse",
            "key": "L",
            "alt": [],
            "use": "Draws circles and ellipses."
          },
          {
            "id": "polygon",
            "name": "Polygon",
            "key": "",
            "alt": [],
            "use": "Draws regular polygons with a chosen number of sides."
          },
          {
            "id": "star",
            "name": "Star",
            "key": "",
            "alt": [],
            "use": "Draws a star with adjustable points and inner and outer radii."
          },
          {
            "id": "flare",
            "name": "Flare",
            "key": "",
            "alt": [],
            "use": "Creates a lens flare with a luminous center, rings, and rays."
          }
        ]
      },
      {
        "parent": "paintbrush",
        "tools": [
          {
            "id": "paintbrush",
            "name": "Paintbrush",
            "key": "B",
            "alt": [],
            "use": "Applies a brush appearance along a freehand path."
          },
          {
            "id": "blob-brush",
            "name": "Blob Brush",
            "key": "Shift+B",
            "alt": [],
            "use": "Paints filled vector shapes that can merge with compatible neighboring shapes."
          }
        ]
      },
      {
        "parent": "shaper",
        "tools": [
          {
            "id": "shaper",
            "name": "Shaper",
            "key": "Shift+N",
            "alt": [],
            "use": "Recognizes rough geometric gestures as vector shapes and combines shapes with scribbles."
          },
          {
            "id": "pencil",
            "name": "Pencil",
            "key": "N",
            "alt": [],
            "use": "Draws or redraws a freehand vector path."
          },
          {
            "id": "smooth",
            "name": "Smooth",
            "key": "",
            "alt": [],
            "use": "Reduces bumps along a selected path by drawing over it."
          },
          {
            "id": "path-eraser",
            "name": "Path Eraser",
            "key": "",
            "alt": [],
            "use": "Erases the length of a selected path that you trace over."
          },
          {
            "id": "join",
            "name": "Join",
            "key": "",
            "alt": [],
            "use": "Joins nearby open paths and trims excess segments with a brush stroke."
          }
        ]
      },
      {
        "parent": "eraser",
        "tools": [
          {
            "id": "eraser",
            "name": "Eraser",
            "key": "Shift+E",
            "alt": [],
            "use": "Brushes away portions of vector artwork along the dragged stroke."
          },
          {
            "id": "scissors",
            "name": "Scissors",
            "key": "C",
            "alt": [],
            "use": "Cuts a path at the anchor or segment you click."
          },
          {
            "id": "knife",
            "name": "Knife",
            "key": "",
            "alt": [],
            "use": "Slices filled artwork into separate shapes along a drawn cut."
          }
        ]
      },
      {
        "parent": "rotate",
        "tools": [
          {
            "id": "rotate",
            "name": "Rotate",
            "key": "R",
            "alt": [],
            "use": "Rotates artwork around a chosen reference point."
          },
          {
            "id": "reflect",
            "name": "Reflect",
            "key": "O",
            "alt": [],
            "use": "Mirrors artwork across an axis."
          }
        ]
      },
      {
        "parent": "scale",
        "tools": [
          {
            "id": "scale",
            "name": "Scale",
            "key": "S",
            "alt": [],
            "use": "Resizes artwork relative to a reference point."
          },
          {
            "id": "shear",
            "name": "Shear",
            "key": "",
            "alt": [],
            "use": "Slants an object along an axis."
          },
          {
            "id": "reshape",
            "name": "Reshape",
            "key": "",
            "alt": [],
            "use": "Repositions part of a path while preserving its overall continuity."
          }
        ]
      },
      {
        "parent": "width",
        "tools": [
          {
            "id": "width",
            "name": "Width",
            "key": "Shift+W",
            "alt": [],
            "use": "Adjusts the width of a stroke locally along its path."
          },
          {
            "id": "warp",
            "name": "Warp",
            "key": "Shift+R",
            "alt": [],
            "use": "Pushes parts of an outline in the direction you brush."
          },
          {
            "id": "twirl",
            "name": "Twirl",
            "key": "",
            "alt": [],
            "use": "Twists nearby portions of artwork around the pointer."
          },
          {
            "id": "pucker",
            "name": "Pucker",
            "key": "",
            "alt": [],
            "use": "Pulls parts of an outline toward the center of the brush."
          },
          {
            "id": "bloat",
            "name": "Bloat",
            "key": "",
            "alt": [],
            "use": "Pushes parts of an outline outward from the center of the brush."
          },
          {
            "id": "scallop",
            "name": "Scallop",
            "key": "",
            "alt": [],
            "use": "Adds rounded indentations to the outline where you brush."
          },
          {
            "id": "crystallize",
            "name": "Crystallize",
            "key": "",
            "alt": [],
            "use": "Pulls an outline into sharp outward spikes."
          },
          {
            "id": "wrinkle",
            "name": "Wrinkle",
            "key": "",
            "alt": [],
            "use": "Adds irregular folds and ripples along an outline."
          }
        ]
      },
      {
        "parent": "free-transform",
        "tools": [
          {
            "id": "free-transform",
            "name": "Free Transform",
            "key": "E",
            "alt": [],
            "use": "Scales, rotates, shears, or distorts artwork with an on-canvas bounding box."
          },
          {
            "id": "puppet-warp",
            "name": "Puppet Warp",
            "key": "",
            "alt": [],
            "use": "Places and moves pins to bend parts of an object while other areas remain anchored."
          }
        ]
      },
      {
        "parent": "shape-builder",
        "tools": [
          {
            "id": "shape-builder",
            "name": "Shape Builder",
            "key": "Shift+M",
            "alt": [],
            "use": "Merges or removes regions where selected shapes overlap."
          },
          {
            "id": "live-paint-bucket",
            "name": "Live Paint Bucket",
            "key": "K",
            "alt": [],
            "use": "Applies color to faces or edges in a Live Paint group."
          },
          {
            "id": "live-paint-selection",
            "name": "Live Paint Selection",
            "key": "Shift+L",
            "alt": [],
            "use": "Selects individual faces or edges of a Live Paint group."
          }
        ]
      },
      {
        "parent": "perspective-grid",
        "tools": [
          {
            "id": "perspective-grid",
            "name": "Perspective Grid",
            "key": "Shift+P",
            "alt": [],
            "use": "Displays and adjusts the perspective grid and its vanishing points."
          },
          {
            "id": "perspective-selection",
            "name": "Perspective Selection",
            "key": "Shift+V",
            "alt": [],
            "use": "Selects, moves, and attaches artwork in perspective."
          }
        ]
      },
      {
        "parent": "mesh",
        "tools": [
          {
            "id": "mesh",
            "name": "Mesh",
            "key": "U",
            "alt": [],
            "use": "Adds or edits mesh points for localized color transitions within an object."
          }
        ]
      },
      {
        "parent": "gradient",
        "tools": [
          {
            "id": "gradient",
            "name": "Gradient",
            "key": "G",
            "alt": [],
            "use": "Sets a gradient's direction and extent directly on an object."
          }
        ]
      },
      {
        "parent": "dimension",
        "tools": [
          {
            "id": "dimension",
            "name": "Dimension",
            "key": "",
            "alt": [],
            "use": "Creates labeled linear, angular, or radial measurements in artwork."
          }
        ]
      },
      {
        "parent": "eyedropper",
        "tools": [
          {
            "id": "eyedropper",
            "name": "Eyedropper",
            "key": "I",
            "alt": [],
            "use": "Samples color or appearance attributes for selected artwork."
          },
          {
            "id": "measure",
            "name": "Measure",
            "key": "",
            "alt": [],
            "use": "Reports measurements in the Info panel, including distance and angle between two points."
          }
        ]
      },
      {
        "parent": "blend",
        "tools": [
          {
            "id": "blend",
            "name": "Blend",
            "key": "W",
            "alt": [],
            "use": "Builds intermediate objects between selected shapes."
          }
        ]
      },
      {
        "parent": "symbol-sprayer",
        "tools": [
          {
            "id": "symbol-sprayer",
            "name": "Symbol Sprayer",
            "key": "Shift+S",
            "alt": [],
            "use": "Places multiple instances of a symbol into a symbol set."
          },
          {
            "id": "symbol-shifter",
            "name": "Symbol Shifter",
            "key": "",
            "alt": [],
            "use": "Moves symbol instances within a set."
          },
          {
            "id": "symbol-scruncher",
            "name": "Symbol Scruncher",
            "key": "",
            "alt": [],
            "use": "Changes the spacing between neighboring symbol instances."
          },
          {
            "id": "symbol-sizer",
            "name": "Symbol Sizer",
            "key": "",
            "alt": [],
            "use": "Changes the size of individual instances in a symbol set."
          },
          {
            "id": "symbol-spinner",
            "name": "Symbol Spinner",
            "key": "",
            "alt": [],
            "use": "Rotates instances within a symbol set."
          },
          {
            "id": "symbol-stainer",
            "name": "Symbol Stainer",
            "key": "",
            "alt": [],
            "use": "Tints symbol instances toward a chosen color."
          },
          {
            "id": "symbol-screener",
            "name": "Symbol Screener",
            "key": "",
            "alt": [],
            "use": "Changes the transparency of instances within a symbol set."
          },
          {
            "id": "symbol-styler",
            "name": "Symbol Styler",
            "key": "",
            "alt": [],
            "use": "Applies a selected graphic style to instances in a symbol set."
          }
        ]
      },
      {
        "parent": "column-graph",
        "tools": [
          {
            "id": "column-graph",
            "name": "Column Graph",
            "key": "J",
            "alt": [],
            "use": "Creates a graph with separate vertical columns for values."
          },
          {
            "id": "stacked-column-graph",
            "name": "Stacked Column Graph",
            "key": "",
            "alt": [],
            "use": "Creates vertical columns whose segments show the components of each total."
          },
          {
            "id": "bar-graph",
            "name": "Bar Graph",
            "key": "",
            "alt": [],
            "use": "Creates a graph with separate horizontal bars for values."
          },
          {
            "id": "stacked-bar-graph",
            "name": "Stacked Bar Graph",
            "key": "",
            "alt": [],
            "use": "Creates horizontal bars whose segments show components of a total."
          },
          {
            "id": "line-graph",
            "name": "Line Graph",
            "key": "",
            "alt": [],
            "use": "Plots data values as points connected by lines."
          },
          {
            "id": "area-graph",
            "name": "Area Graph",
            "key": "",
            "alt": [],
            "use": "Plots a series with a filled area under its line."
          },
          {
            "id": "scatter-graph",
            "name": "Scatter Graph",
            "key": "",
            "alt": [],
            "use": "Plots paired numeric values as points on two axes."
          },
          {
            "id": "pie-graph",
            "name": "Pie Graph",
            "key": "",
            "alt": [],
            "use": "Draws a circle divided into slices proportional to values."
          },
          {
            "id": "radar-graph",
            "name": "Radar Graph",
            "key": "",
            "alt": [],
            "use": "Plots values along axes radiating from a common center."
          }
        ]
      },
      {
        "parent": "artboard",
        "tools": [
          {
            "id": "artboard",
            "name": "Artboard",
            "key": "Shift+O",
            "alt": [],
            "use": "Creates, moves, and resizes artboards."
          }
        ]
      },
      {
        "parent": "slice",
        "tools": [
          {
            "id": "slice",
            "name": "Slice",
            "key": "Shift+K",
            "alt": [],
            "use": "Marks a rectangular region of artwork for separate image export."
          },
          {
            "id": "slice-selection",
            "name": "Slice Selection",
            "key": "",
            "alt": [],
            "use": "Selects and adjusts existing slices."
          }
        ]
      },
      {
        "parent": "hand",
        "tools": [
          {
            "id": "hand",
            "name": "Hand",
            "key": "H",
            "alt": [],
            "use": "Pans the view across the artboard."
          },
          {
            "id": "rotate-view",
            "name": "Rotate View",
            "key": "Shift+H",
            "alt": [],
            "use": "Turns the canvas view without rotating the artwork itself."
          },
          {
            "id": "print-tiling",
            "name": "Print Tiling",
            "key": "",
            "alt": [],
            "use": "Repositions the printable page tile relative to the artboard."
          }
        ]
      },
      {
        "parent": "objects-on-path",
        "tools": [
          {
            "id": "objects-on-path",
            "name": "Objects on Path",
            "key": "",
            "alt": [],
            "use": "Attaches multiple objects to a path for positioning and reordering along it."
          }
        ]
      },
      {
        "parent": "zoom",
        "tools": [
          {
            "id": "zoom",
            "name": "Zoom",
            "key": "Z",
            "alt": [],
            "use": "Changes the magnification of the document view."
          }
        ]
      }
    ]
  },
  "indesign": {
    "name": "InDesign",
    "badge": "Id",
    "version": "InDesign 2025 (20.x)",
    "groups": [
      {
        "parent": "selection",
        "tools": [
          {
            "id": "selection",
            "name": "Selection",
            "key": "V",
            "alt": [
              "Escape"
            ],
            "use": "Selects and moves a frame together with its content."
          }
        ]
      },
      {
        "parent": "direct-selection",
        "tools": [
          {
            "id": "direct-selection",
            "name": "Direct Selection",
            "key": "A",
            "alt": [],
            "use": "Selects individual anchor points or the content inside a frame."
          }
        ]
      },
      {
        "parent": "page",
        "tools": [
          {
            "id": "page",
            "name": "Page",
            "key": "Shift+P",
            "alt": [],
            "use": "Selects a page so its size or position can be changed independently."
          }
        ]
      },
      {
        "parent": "gap",
        "tools": [
          {
            "id": "gap",
            "name": "Gap",
            "key": "U",
            "alt": [],
            "use": "Adjusts the space between neighboring frames."
          }
        ]
      },
      {
        "parent": "content-collector",
        "tools": [
          {
            "id": "content-collector",
            "name": "Content Collector",
            "key": "B",
            "alt": [],
            "use": "Collects page items into the Content Conveyor for reuse."
          },
          {
            "id": "content-placer",
            "name": "Content Placer",
            "key": "B",
            "alt": [],
            "use": "Places a collected item from the Content Conveyor into a layout."
          }
        ]
      },
      {
        "parent": "type",
        "tools": [
          {
            "id": "type",
            "name": "Type",
            "key": "T",
            "alt": [],
            "use": "Creates a text frame and edits the characters it contains."
          },
          {
            "id": "type-on-a-path",
            "name": "Type on a Path",
            "key": "Shift+T",
            "alt": [],
            "use": "Sets editable lettering along an existing open or closed path."
          }
        ]
      },
      {
        "parent": "line",
        "tools": [
          {
            "id": "line",
            "name": "Line",
            "key": "\\",
            "alt": [],
            "use": "Draws a straight line between two endpoints."
          }
        ]
      },
      {
        "parent": "pen",
        "tools": [
          {
            "id": "pen",
            "name": "Pen",
            "key": "P",
            "alt": [],
            "use": "Draws paths by placing anchors and dragging direction handles."
          },
          {
            "id": "add-anchor-point",
            "name": "Add Anchor Point",
            "key": "=",
            "alt": [
              "+"
            ],
            "use": "Inserts a new anchor on an existing path segment."
          },
          {
            "id": "delete-anchor-point",
            "name": "Delete Anchor Point",
            "key": "-",
            "alt": [],
            "use": "Removes an anchor while keeping the path connected."
          },
          {
            "id": "convert-direction-point",
            "name": "Convert Direction Point",
            "key": "Shift+C",
            "alt": [],
            "use": "Changes a corner point to a smooth point or turns a smooth point into a corner."
          }
        ]
      },
      {
        "parent": "pencil",
        "tools": [
          {
            "id": "pencil",
            "name": "Pencil",
            "key": "N",
            "alt": [],
            "use": "Draws or reshapes paths freehand."
          },
          {
            "id": "smooth",
            "name": "Smooth",
            "key": "",
            "alt": [],
            "use": "Reduces bumps and excess anchor points along a drawn path."
          },
          {
            "id": "erase",
            "name": "Erase",
            "key": "",
            "alt": [],
            "use": "Removes the section of a selected path that you drag over."
          }
        ]
      },
      {
        "parent": "rectangle-frame",
        "tools": [
          {
            "id": "rectangle-frame",
            "name": "Rectangle Frame",
            "key": "F",
            "alt": [],
            "use": "Draws an empty four-sided graphics frame ready to receive an image."
          },
          {
            "id": "ellipse-frame",
            "name": "Ellipse Frame",
            "key": "",
            "alt": [],
            "use": "Draws a circular or oval placeholder for a graphic."
          },
          {
            "id": "polygon-frame",
            "name": "Polygon Frame",
            "key": "",
            "alt": [],
            "use": "Draws a many-sided placeholder that can hold a placed graphic."
          }
        ]
      },
      {
        "parent": "rectangle",
        "tools": [
          {
            "id": "rectangle",
            "name": "Rectangle",
            "key": "M",
            "alt": [],
            "use": "Draws a four-sided shape with a fill and stroke."
          },
          {
            "id": "ellipse",
            "name": "Ellipse",
            "key": "L",
            "alt": [],
            "use": "Draws a circle or oval as a shape."
          },
          {
            "id": "polygon",
            "name": "Polygon",
            "key": "",
            "alt": [],
            "use": "Draws a shape with a chosen number of sides and optional star inset."
          }
        ]
      },
      {
        "parent": "scissors",
        "tools": [
          {
            "id": "scissors",
            "name": "Scissors",
            "key": "C",
            "alt": [],
            "use": "Splits an existing path at the point you click."
          }
        ]
      },
      {
        "parent": "free-transform",
        "tools": [
          {
            "id": "free-transform",
            "name": "Free Transform",
            "key": "E",
            "alt": [],
            "use": "Combines resizing, rotation and skewing in one tool."
          },
          {
            "id": "rotate",
            "name": "Rotate",
            "key": "R",
            "alt": [],
            "use": "Turns a selection around a reference point."
          },
          {
            "id": "scale",
            "name": "Scale",
            "key": "S",
            "alt": [],
            "use": "Resizes a selection relative to a reference point."
          },
          {
            "id": "shear",
            "name": "Shear",
            "key": "O",
            "alt": [],
            "use": "Slants a selection along an axis."
          }
        ]
      },
      {
        "parent": "gradient-swatch",
        "tools": [
          {
            "id": "gradient-swatch",
            "name": "Gradient Swatch",
            "key": "G",
            "alt": [],
            "use": "Changes a gradient’s direction and extent across a selected object."
          }
        ]
      },
      {
        "parent": "gradient-feather",
        "tools": [
          {
            "id": "gradient-feather",
            "name": "Gradient Feather",
            "key": "Shift+G",
            "alt": [],
            "use": "Applies a directional transition from opaque to transparent."
          }
        ]
      },
      {
        "parent": "note",
        "tools": [
          {
            "id": "note",
            "name": "Note",
            "key": "",
            "alt": [],
            "use": "Inserts an editorial note at a text location."
          }
        ]
      },
      {
        "parent": "color-theme",
        "tools": [
          {
            "id": "color-theme",
            "name": "Color Theme",
            "key": "Shift+I",
            "alt": [],
            "use": "Samples colors from artwork to generate a five-color theme."
          },
          {
            "id": "eyedropper",
            "name": "Eyedropper",
            "key": "I",
            "alt": [],
            "use": "Samples appearance or text formatting and applies it to other objects or text."
          },
          {
            "id": "measure",
            "name": "Measure",
            "key": "K",
            "alt": [],
            "use": "Reports the distance and angle between two points in the Info panel."
          }
        ]
      },
      {
        "parent": "hand",
        "tools": [
          {
            "id": "hand",
            "name": "Hand",
            "key": "H",
            "alt": [],
            "use": "Pans the document within the window."
          }
        ]
      },
      {
        "parent": "zoom",
        "tools": [
          {
            "id": "zoom",
            "name": "Zoom",
            "key": "Z",
            "alt": [],
            "use": "Changes the magnification of the document view."
          }
        ]
      }
    ]
  },
  "premiere": {
    "name": "Premiere Pro",
    "badge": "Pr",
    "version": "Premiere Pro 2025 (25.2–25.6)",
    "groups": [
      {
        "parent": "selection",
        "tools": [
          {
            "id": "selection",
            "name": "Selection",
            "key": "V",
            "alt": [],
            "use": "Selects and moves clips and other items."
          }
        ]
      },
      {
        "parent": "track-select-forward",
        "tools": [
          {
            "id": "track-select-forward",
            "name": "Track Select Forward",
            "key": "A",
            "alt": [],
            "use": "Selects a clip and the clips following it in the timeline."
          },
          {
            "id": "track-select-backward",
            "name": "Track Select Backward",
            "key": "Shift+A",
            "alt": [],
            "use": "Selects a clip and the clips preceding it in the timeline."
          }
        ]
      },
      {
        "parent": "ripple-edit",
        "tools": [
          {
            "id": "ripple-edit",
            "name": "Ripple Edit",
            "key": "B",
            "alt": [],
            "use": "Trims one clip edge and shifts later clips to keep the sequence together."
          },
          {
            "id": "rolling-edit",
            "name": "Rolling Edit",
            "key": "N",
            "alt": [],
            "use": "Moves a cut by trimming the touching ends of two neighboring clips equally in opposite directions."
          },
          {
            "id": "rate-stretch",
            "name": "Rate Stretch",
            "key": "R",
            "alt": [],
            "use": "Changes playback speed as you drag a clip edge to fit a new duration."
          },
          {
            "id": "remix",
            "name": "Remix",
            "key": "",
            "alt": [],
            "use": "Rearranges musical sections to fit a target duration while preserving the beat."
          }
        ]
      },
      {
        "parent": "razor",
        "tools": [
          {
            "id": "razor",
            "name": "Razor",
            "key": "C",
            "alt": [],
            "use": "Splits clips at the frame you click."
          }
        ]
      },
      {
        "parent": "slip",
        "tools": [
          {
            "id": "slip",
            "name": "Slip",
            "key": "Y",
            "alt": [],
            "use": "Changes which source frames appear inside a clip while its timeline boundaries stay fixed."
          },
          {
            "id": "slide",
            "name": "Slide",
            "key": "U",
            "alt": [],
            "use": "Moves a clip along the timeline while trimming its neighbors to make room."
          }
        ]
      },
      {
        "parent": "pen",
        "tools": [
          {
            "id": "pen",
            "name": "Pen",
            "key": "P",
            "alt": [],
            "use": "Adds keyframes in the timeline and draws freeform graphics paths in the Program Monitor."
          }
        ]
      },
      {
        "parent": "rectangle",
        "tools": [
          {
            "id": "rectangle",
            "name": "Rectangle",
            "key": "",
            "alt": [],
            "use": "Draws a four-sided shape layer in the Program Monitor."
          },
          {
            "id": "ellipse",
            "name": "Ellipse",
            "key": "",
            "alt": [],
            "use": "Draws a round or oval shape layer in the Program Monitor."
          },
          {
            "id": "polygon",
            "name": "Polygon",
            "key": "",
            "alt": [],
            "use": "Draws a straight-sided polygon as a graphic shape layer."
          }
        ]
      },
      {
        "parent": "hand",
        "tools": [
          {
            "id": "hand",
            "name": "Hand",
            "key": "H",
            "alt": [],
            "use": "Pans the visible timeline without moving clips."
          },
          {
            "id": "zoom",
            "name": "Zoom",
            "key": "Z",
            "alt": [],
            "use": "Magnifies or reduces the timeline view."
          }
        ]
      },
      {
        "parent": "type",
        "tools": [
          {
            "id": "type",
            "name": "Type",
            "key": "T",
            "alt": [],
            "use": "Creates editable horizontal text in the Program Monitor."
          },
          {
            "id": "vertical-type",
            "name": "Vertical Type",
            "key": "",
            "alt": [],
            "use": "Creates editable text that runs from top to bottom."
          }
        ]
      },
      {
        "parent": "generative-extend",
        "tools": [
          {
            "id": "generative-extend",
            "name": "Generative Extend",
            "key": "",
            "alt": [],
            "use": "Generates additional video or ambient audio at the edge of a clip."
          }
        ]
      }
    ]
  }
};
