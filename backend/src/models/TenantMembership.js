
import mongoose from "mongoose";

const tenantMembershipSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    tenantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Tenant",
      required: true,
    },

    role: {
      type: String,
      enum: ["super_admin", "admin", "staff"],
      required: true,
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  {
    timestamps: true,
  }
);

tenantMembershipSchema.index(
  { userId: 1, tenantId: 1 },
  { unique: true }
);

const TenantMembership = mongoose.model(
  "TenantMembership",
  tenantMembershipSchema
);

export default TenantMembership;
