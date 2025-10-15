import { AuditLog } from '../models/index.js';

// Log audit entry
export const logAudit = async (tableName, recordId, action, userId, oldValues = null, newValues = null, description = '', ipAddress = null, userAgent = null) => {
  try {
    await AuditLog.create({
      table_name: tableName,
      record_id: recordId.toString(),
      action,
      performed_by: userId,
      old_values: oldValues,
      new_values: newValues,
      description,
      ip_address: ipAddress,
      user_agent: userAgent
    });
  } catch (error) {
    console.error('Audit logging error:', error);
    // Don't throw error - audit logging should not break the main operation
  }
};

// Audit middleware - automatically log actions
export const auditMiddleware = (action, tableName) => {
  return async (req, res, next) => {
    // Store original json function
    const originalJson = res.json.bind(res);

    // Override json function to log after response
    res.json = function(data) {
      // Only log successful operations
      if (data.success && req.user) {
        const recordId = data.data?.id || 
                        data.data?.project_id || 
                        data.data?.agency_id || 
                        data.data?.user_id || 
                        req.params.id || 
                        'unknown';

        const ipAddress = req.ip || req.connection.remoteAddress;
        const userAgent = req.get('user-agent');

        logAudit(
          tableName,
          recordId,
          action,
          req.user.user_id,
          req.body.oldValues || null,
          req.body.newValues || data.data || null,
          req.body.description || `${action} operation on ${tableName}`,
          ipAddress,
          userAgent
        );
      }

      // Call original json function
      return originalJson(data);
    };

    next();
  };
};

export default {
  logAudit,
  auditMiddleware
};
